// 更新的核心：切块、清单、发布、下载、替换。启动器和发布工具共用。
// 用 Windows 自带的 .NET Framework 编译器编译，只能写 C# 5（不能用 $""、?.、nameof 这些）。
using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Threading;

namespace SilentValley
{
    /// 给玩家看的错误，文字直接显示
    public class UpdateError : Exception
    {
        public UpdateError(string m) : base(m) { }
        public UpdateError(string m, Exception e) : base(m, e) { }
    }

    public class Chunk
    {
        public byte[] Hash;      // 原始内容的 SHA-256
        public string Key;
        public int Size;         // 原始大小
        public int Stored;       // 在数据包里占多少；比 Size 小说明压缩过
        public int Pack;
        public long Offset;
    }

    public class Entry
    {
        public string Path;      // 相对路径，用 / 分隔
        public long Size;
        public int[] Chunks;
    }

    public static class Util
    {
        [ThreadStatic] static SHA256 sha;

        public static byte[] Hash(byte[] b, int off, int n)
        {
            if (sha == null) sha = new SHA256CryptoServiceProvider();    // 走系统的实现，比 SHA256.Create() 在 .NET Framework 上快几倍
            return sha.ComputeHash(b, off, n);
        }

        public static string Hex(byte[] b)
        {
            StringBuilder s = new StringBuilder(b.Length * 2);
            foreach (byte x in b) s.Append(x.ToString("x2"));
            return s.ToString();
        }

        public static bool Same(byte[] a, byte[] b)
        {
            if (a.Length != b.Length) return false;
            for (int i = 0; i < a.Length; i++) if (a[i] != b[i]) return false;
            return true;
        }

        public static void ReadFull(Stream s, byte[] b, int off, int n)
        {
            while (n > 0)
            {
                int r = s.Read(b, off, n);
                if (r <= 0) throw new EndOfStreamException();
                off += r; n -= r;
            }
        }

        public static string SizeText(long n)
        {
            if (n >= 1L << 30) return (n / (double)(1L << 30)).ToString("0.00") + " GB";
            if (n >= 1L << 20) return (n / (double)(1L << 20)).ToString("0.0") + " MB";
            return Math.Max(n > 0 ? 1 : 0, n >> 10) + " KB";
        }

        public static string Local(string root, string rel)
        {
            return Path.Combine(root, rel.Replace('/', Path.DirectorySeparatorChar));
        }

        public static void Remove(string f)
        {
            if (!File.Exists(f)) return;
            File.SetAttributes(f, FileAttributes.Normal);
            File.Delete(f);
        }
    }

    /// 一个版本由哪些文件组成、每个文件由哪些块拼成、每块在哪个数据包的什么位置
    public class Manifest
    {
        const int Magic = 0x31565355;
        public string Version = "";
        public List<string> Packs = new List<string>();
        public List<Chunk> Chunks = new List<Chunk>();
        public List<Entry> Files = new List<Entry>();

        public byte[] Save()
        {
            MemoryStream m = new MemoryStream();
            using (GZipStream z = new GZipStream(m, CompressionMode.Compress, true))
            using (BinaryWriter w = new BinaryWriter(z, new UTF8Encoding(false)))
            {
                w.Write(Magic); w.Write(Version);
                w.Write(Packs.Count); foreach (string p in Packs) w.Write(p);
                w.Write(Chunks.Count);
                foreach (Chunk c in Chunks) { w.Write(c.Hash); w.Write(c.Size); w.Write(c.Stored); w.Write(c.Pack); w.Write(c.Offset); }
                w.Write(Files.Count);
                foreach (Entry f in Files)
                {
                    w.Write(f.Path); w.Write(f.Size); w.Write(f.Chunks.Length);
                    foreach (int i in f.Chunks) w.Write(i);
                }
            }
            return m.ToArray();
        }

        public static Manifest Load(byte[] data)
        {
            Manifest m = new Manifest();
            try
            {
                using (BinaryReader r = new BinaryReader(new GZipStream(new MemoryStream(data), CompressionMode.Decompress), new UTF8Encoding(false)))
                {
                    if (r.ReadInt32() != Magic) throw new InvalidDataException();
                    m.Version = r.ReadString();
                    for (int n = r.ReadInt32(); n > 0; n--) { string p = r.ReadString(); if (!SafeName(p)) throw new InvalidDataException(); m.Packs.Add(p); }
                    for (int n = r.ReadInt32(); n > 0; n--)
                    {
                        Chunk c = new Chunk();
                        c.Hash = r.ReadBytes(32); c.Key = Util.Hex(c.Hash); c.Size = r.ReadInt32(); c.Stored = r.ReadInt32(); c.Pack = r.ReadInt32(); c.Offset = r.ReadInt64();
                        if (c.Hash.Length != 32 || c.Size <= 0 || c.Size > Chunker.Max || c.Stored <= 0 || c.Stored > c.Size || c.Pack < 0 || c.Pack >= m.Packs.Count || c.Offset < 0) throw new InvalidDataException();
                        m.Chunks.Add(c);
                    }
                    for (int n = r.ReadInt32(); n > 0; n--)
                    {
                        Entry f = new Entry(); long sum = 0;
                        f.Path = r.ReadString(); f.Size = r.ReadInt64(); int k = r.ReadInt32();
                        if (!SafePath(f.Path) || k < 0) throw new InvalidDataException();
                        List<int> l = new List<int>();
                        for (int i = 0; i < k; i++) { int c = r.ReadInt32(); if (c < 0 || c >= m.Chunks.Count) throw new InvalidDataException(); l.Add(c); sum += m.Chunks[c].Size; }
                        if (sum != f.Size) throw new InvalidDataException();
                        f.Chunks = l.ToArray(); m.Files.Add(f);
                    }
                }
            }
            catch (UpdateError) { throw; }
            catch (Exception e) { throw new UpdateError("更新清单是坏的，请稍后再试。", e); }
            return m;
        }

        static bool SafeName(string p)
        {
            if (p.Length == 0) return false;
            foreach (char c in p) if (!(c >= '0' && c <= '9' || c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c == '.' || c == '_' || c == '-')) return false;
            return p != "." && p != "..";
        }

        /// 清单来自网络：不许写到游戏文件夹外面，也不许碰启动器自己的数据
        public static bool SafePath(string p)
        {
            if (p.Length == 0 || p.IndexOfAny(new char[] { '\\', ':', '*', '?', '"', '<', '>', '|', '\0' }) >= 0) return false;
            string[] parts = p.Split('/');
            foreach (string s in parts) if (s.Length == 0 || s.Trim(' ', '.').Length == 0 || s.EndsWith(".") || s.EndsWith(" ")) return false;
            return !string.Equals(parts[0], Updater.DataDir, StringComparison.OrdinalIgnoreCase);
        }

        public string Signature(Entry f)
        {
            StringBuilder s = new StringBuilder();
            foreach (int i in f.Chunks) s.Append(Chunks[i].Key);
            return s.ToString();
        }
    }

    /// 按内容决定在哪里切：前面插进或删掉一段，后面的切口不跟着挪，没变的块还认得出来
    public static class Chunker
    {
        public const int Min = 32 << 10, Max = 512 << 10;
        const ulong Mask = ((1UL << 17) - 1) << 47;      // 平均约 128 KB 一块
        static readonly ulong[] Gear = MakeGear();

        static ulong[] MakeGear()
        {
            ulong[] g = new ulong[256]; ulong x = 417;
            unchecked
            {
                for (int i = 0; i < 256; i++)
                {
                    x += 0x9E3779B97F4A7C15UL; ulong z = x;
                    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9UL; z = (z ^ (z >> 27)) * 0x94D049BB133111EBUL; g[i] = z ^ (z >> 31);
                }
            }
            return g;
        }

        static int Cut(byte[] b, int off, int n)
        {
            if (n <= Min) return n;
            int end = off + Math.Min(n, Max); ulong h = 0;
            unchecked
            {
                for (int i = off + Min - 64; i < end; i++)
                {
                    h = (h << 1) + Gear[b[i]];
                    if (i >= off + Min && (h & Mask) == 0) return i + 1 - off;
                }
            }
            return end - off;
        }

        /// 每切出一块调用一次 got(缓冲, 起点, 长度)
        public static void Run(Stream s, Action<byte[], int, int> got)
        {
            byte[] b = new byte[8 << 20]; int have = 0, at = 0; bool eof = false;
            while (true)
            {
                if (!eof && have - at < Max)
                {
                    Buffer.BlockCopy(b, at, b, 0, have - at); have -= at; at = 0;
                    while (have < b.Length) { int r = s.Read(b, have, b.Length - have); if (r <= 0) { eof = true; break; } have += r; }
                }
                if (at == have) return;
                int n = Cut(b, at, have - at); got(b, at, n); at += n;
            }
        }
    }

    /// latest.txt：一行一个“名字=值”
    public class Latest
    {
        public string Version = "", Manifest = "", Sha = "", Notes = "";

        public static Latest Parse(string t)
        {
            Latest l = new Latest();
            foreach (string line in t.Split('\n'))
            {
                int i = line.IndexOf('='); if (i < 0) continue;
                string k = line.Substring(0, i).Trim().Trim('\uFEFF'), v = line.Substring(i + 1).Trim();
                if (k == "version") l.Version = v; else if (k == "manifest") l.Manifest = v; else if (k == "sha256") l.Sha = v; else if (k == "notes") l.Notes = v;
            }
            if (l.Manifest.Length == 0 || l.Sha.Length != 64) throw new UpdateError("更新地址返回的内容不对，可能是地址填错了，或者网络需要登录。");
            return l;
        }

        public override string ToString()
        {
            return "version=" + Version + "\nmanifest=" + Manifest + "\nsha256=" + Sha + "\nnotes=" + Notes + "\n";
        }
    }

    public class Http
    {
        readonly string root;
        public volatile bool Cancel;

        public Http(string url)
        {
            Uri u;
            if (string.IsNullOrEmpty(url) || !Uri.TryCreate(url.TrimEnd('/') + "/", UriKind.Absolute, out u)) throw new UpdateError("这个版本还没有设置更新地址。");
            // 块的校验值也是从这个地址来的，所以公网上只认 https；局域网和本机试的时候可以用 http
            if (u.Scheme != "https" && !(u.Scheme == "http" && Lan(u))) throw new UpdateError("更新地址必须以 https:// 开头。");
            root = u.AbsoluteUri;
            ServicePointManager.SecurityProtocol |= (SecurityProtocolType)3072;      // TLS 1.2，老的编译目标默认不开
            ServicePointManager.DefaultConnectionLimit = 16;
        }

        static bool Lan(Uri u)
        {
            if (u.IsLoopback) return true;
            IPAddress a; if (!IPAddress.TryParse(u.Host, out a)) return false;
            byte[] b = a.GetAddressBytes();
            return b.Length == 4 && (b[0] == 10 || b[0] == 192 && b[1] == 168 || b[0] == 172 && b[1] >= 16 && b[1] < 32);
        }

        public byte[] Get(string name) { return Try(name, -1, 0); }
        public byte[] Range(string name, long from, int n) { return Try(name, from, n); }

        byte[] Try(string name, long from, int n)
        {
            int most = from < 0 ? 3 : 9;      // 下数据时多试几次（约半分钟），刚连上就不通的早点告诉玩家
            for (int k = 1; ; k++)
            {
                if (Cancel) throw new OperationCanceledException();
                try { return Once(name, from, n); }
                catch (WebException e)
                {
                    HttpWebResponse r = e.Response as HttpWebResponse; int code = r == null ? 0 : (int)r.StatusCode;
                    if (r != null) r.Close();
                    if (code == 404 || code == 403) throw new UpdateError("更新服务器上没有这个文件（" + code + "）：" + name, e);
                    if (k >= most) throw new UpdateError("连不上更新服务器，请检查网络后再试。" + (code > 0 ? "（" + code + "）" : ""), e);
                }
                catch (IOException e) { if (k >= most) throw new UpdateError("下载中断了，请检查网络后再试。已经下好的部分会保留。", e); }
                for (int t = 0; t < Math.Min(60, 3 << k) && !Cancel; t++) Thread.Sleep(100);
            }
        }

        byte[] Once(string name, long from, int n)
        {
            // latest.txt 每次都要新的，免得中间的缓存给旧的
            HttpWebRequest q = (HttpWebRequest)WebRequest.Create(root + name + (name == "latest.txt" ? "?t=" + DateTime.UtcNow.Ticks : ""));
            q.UserAgent = "GameLauncher"; q.Timeout = 20000; q.ReadWriteTimeout = 30000;
            if (from >= 0) q.AddRange(from, from + n - 1);
            using (HttpWebResponse r = (HttpWebResponse)q.GetResponse())
            using (Stream s = r.GetResponseStream())
            {
                if (from >= 0)
                {
                    if (r.StatusCode != HttpStatusCode.PartialContent) throw new UpdateError("更新服务器不支持分段下载，请联系作者换一个存放地址。");
                    byte[] b = new byte[n]; Util.ReadFull(s, b, 0, n); return b;
                }
                MemoryStream m = new MemoryStream(); byte[] t = new byte[65536]; int k;
                while ((k = s.Read(t, 0, t.Length)) > 0) { m.Write(t, 0, k); if (m.Length > 64 << 20) throw new UpdateError("更新地址返回的内容不对。"); }
                if (r.ContentLength >= 0 && m.Length != r.ContentLength) throw new IOException("short read");
                return m.ToArray();
            }
        }
    }

    /// 把打包好的游戏文件夹变成可以放到网上的更新文件
    public static class Publisher
    {
        const long PackMax = 1L << 30;      // 单个数据包不超过 1 GB，多数网盘和对象存储都放得下

        public class Result { public string Version; public long NewBytes, TotalBytes; public List<string> Unused = new List<string>(); public bool First, Unchanged; }

        public static Result Run(string game, string outDir, string changelog, string url, Action<string> log)
        {
            Directory.CreateDirectory(outDir);
            Result res = new Result(); Manifest old = null; string notes = Notes(changelog, out res.Version);
            string latestFile = Path.Combine(outDir, "latest.txt");
            if (File.Exists(latestFile))
            {
                Latest l = Latest.Parse(File.ReadAllText(latestFile)); byte[] d = File.ReadAllBytes(Path.Combine(outDir, l.Manifest));
                if (Util.Hex(Util.Hash(d, 0, d.Length)) != l.Sha) throw new UpdateError("Update 文件夹里的清单和 latest.txt 对不上。把服务器上的 latest.txt 和 manifest 文件下载回来盖掉它们，再试一次。");
                old = Manifest.Load(d);
            }
            else if (!string.IsNullOrEmpty(url))
            {
                // 本机的 Update 文件夹没了：从服务器上接着算，不用整个重传
                try
                {
                    Http h = new Http(url); Latest l = Latest.Parse(Encoding.UTF8.GetString(h.Get("latest.txt"))); byte[] d = h.Get(l.Manifest);
                    if (Util.Hex(Util.Hash(d, 0, d.Length)) == l.Sha) { old = Manifest.Load(d); log("Continuing from the version on the server: " + old.Version); }
                }
                catch (UpdateError e) { log("No earlier version on the server (" + (e.InnerException == null ? "bad address" : e.InnerException.Message) + "). Making a full one."); }
            }

            string stamp = DateTime.UtcNow.ToString("yyyyMMddHHmmss"), safe = "";
            foreach (char c in res.Version) if (c >= '0' && c <= '9' || c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z') safe += c;
            stamp = safe + "_" + stamp;

            Manifest m = new Manifest(); m.Version = res.Version;
            Dictionary<string, Chunk> known = new Dictionary<string, Chunk>();
            if (old != null) foreach (Chunk c in old.Chunks) known[c.Key] = c;
            Dictionary<string, int> index = new Dictionary<string, int>(), packs = new Dictionary<string, int>();
            Func<string, int> packId = delegate(string p) { int i; if (!packs.TryGetValue(p, out i)) { i = packs[p] = m.Packs.Count; m.Packs.Add(p); } return i; };

            FileStream pack = null; string packName = null; int packNo = 0; List<string> made = new List<string>();
            try
            {
                foreach (string rel in Scan(game))
                {
                    Entry f = new Entry(); f.Path = rel; List<int> ids = new List<int>();
                    using (FileStream s = new FileStream(Util.Local(game, rel), FileMode.Open, FileAccess.Read, FileShare.Read, 1 << 16))
                    {
                        f.Size = s.Length; if (f.Size > 100 << 20) log("Reading " + rel + " (" + Util.SizeText(f.Size) + ")");
                        Chunker.Run(s, delegate(byte[] b, int off, int n)
                        {
                            byte[] h = Util.Hash(b, off, n); string key = Util.Hex(h); int id;
                            if (!index.TryGetValue(key, out id))
                            {
                                Chunk c = new Chunk(), was; c.Hash = h; c.Key = key; c.Size = n;
                                if (known.TryGetValue(key, out was)) { c.Stored = was.Stored; c.Offset = was.Offset; c.Pack = packId(old.Packs[was.Pack]); }
                                else
                                {
                                    if (pack == null || pack.Position > PackMax)
                                    {
                                        if (pack != null) pack.Dispose();
                                        packName = "data_" + stamp + "_" + packNo++ + ".bin"; pack = File.Create(Path.Combine(outDir, packName)); made.Add(packName);
                                    }
                                    byte[] z = Squeeze(b, off, n);
                                    c.Pack = packId(packName); c.Offset = pack.Position; c.Stored = z == null ? n : z.Length;
                                    if (z == null) pack.Write(b, off, n); else pack.Write(z, 0, z.Length);
                                    res.NewBytes += c.Stored;
                                }
                                id = index[key] = m.Chunks.Count; m.Chunks.Add(c);
                            }
                            ids.Add(id);
                        });
                    }
                    f.Chunks = ids.ToArray(); m.Files.Add(f); res.TotalBytes += f.Size;
                }
            }
            catch
            {
                if (pack != null) { pack.Dispose(); pack = null; }
                foreach (string p in made) Util.Remove(Path.Combine(outDir, p));
                throw;
            }
            finally { if (pack != null) pack.Dispose(); }
            if (m.Files.Count == 0) throw new UpdateError("没有找到打包好的游戏：" + game);

            byte[] data = m.Save(); string sha = Util.Hex(Util.Hash(data, 0, data.Length)), name = "manifest_" + stamp + ".bin", noteName = "notes_" + stamp + ".txt";
            res.First = old == null; res.Unchanged = old != null && res.NewBytes == 0 && Util.Same(old.Save(), data);
            if (!res.Unchanged)
            {
                File.WriteAllBytes(Path.Combine(outDir, name), data);
                File.WriteAllText(Path.Combine(outDir, noteName), notes, new UTF8Encoding(false));
                Latest l = new Latest(); l.Version = m.Version; l.Manifest = name; l.Sha = sha; l.Notes = noteName;
                File.WriteAllText(latestFile, l.ToString(), new UTF8Encoding(false));
            }
            // 压缩包里带上清单，玩家第一次更新时就不用先把整个游戏扫一遍
            Directory.CreateDirectory(Path.Combine(game, Updater.DataDir));
            File.WriteAllBytes(Path.Combine(Path.Combine(game, Updater.DataDir), "installed.bin"), data);
            if (old != null) foreach (string p in old.Packs) if (!packs.ContainsKey(p)) res.Unused.Add(p);
            return res;
        }

        static byte[] Squeeze(byte[] b, int off, int n)
        {
            MemoryStream m = new MemoryStream();
            using (DeflateStream z = new DeflateStream(m, CompressionMode.Compress, true)) z.Write(b, off, n);
            return m.Length < n - n / 16 ? m.ToArray() : null;
        }

        static List<string> Scan(string game)
        {
            string root = Path.GetFullPath(game).TrimEnd('/', '\\'); List<string> l = new List<string>();
            foreach (string f in Directory.GetFiles(root, "*", SearchOption.AllDirectories))
            {
                string rel = f.Substring(root.Length + 1).Replace('\\', '/'), n = Path.GetFileName(f);
                if (rel.StartsWith(Updater.DataDir + "/", StringComparison.OrdinalIgnoreCase) || rel.IndexOf("/Saved/", StringComparison.OrdinalIgnoreCase) >= 0) continue;
                if (n.EndsWith(".pdb", StringComparison.OrdinalIgnoreCase) || n.StartsWith("Manifest_", StringComparison.Ordinal) || n == ".DS_Store") continue;
                if (!Manifest.SafePath(rel)) throw new UpdateError("文件名不能用在更新里：" + rel);
                l.Add(rel);
            }
            l.Sort(StringComparer.Ordinal); return l;
        }

        /// 版本号取更新日志里第一个【】；“打包前请注意”是写给打包的人的，不给玩家看
        static string Notes(string file, out string version)
        {
            version = ""; StringBuilder s = new StringBuilder(); bool on = false, skip = false;
            foreach (string raw in File.ReadAllText(file, Encoding.UTF8).Split('\n'))
            {
                string line = raw.TrimEnd();
                if (line.StartsWith("【", StringComparison.Ordinal))
                {
                    on = true; skip = false; int e = line.IndexOf('】');
                    if (version.Length == 0 && e > 1) version = line.Substring(1, e - 1);
                }
                else if (line.Length > 0 && line[0] != ' ') skip = line.StartsWith("打包", StringComparison.Ordinal);
                if (on && !skip && !line.StartsWith("这个包", StringComparison.Ordinal)) s.Append(line).Append("\r\n");
            }
            if (version.Length == 0) throw new UpdateError("CHANGELOG.txt 里没有找到【版本号】。");
            return s.ToString();
        }
    }

    /// 玩家这边：检查、下载、拼好、替换
    public class Updater
    {
        public const string DataDir = "LauncherData";
        readonly string root, data, staging, self; readonly Http http;
        public Action<string, long, long> Progress = delegate { };      // 正在做什么、完成多少、一共多少（0 = 不知道）
        public Latest Remote; public bool Restart;                      // Restart：启动器自己也换了，要重开

        class Place { public string File; public long Offset; public int Size; }
        class Plan { public Manifest Next; public byte[] Raw; public List<Entry> Change = new List<Entry>(); public Dictionary<string, Place> Have = new Dictionary<string, Place>(); }

        public Updater(string gameDir, string url, string selfPath)
        {
            root = Path.GetFullPath(gameDir); data = Path.Combine(root, DataDir); staging = Path.Combine(data, "staging");
            self = selfPath == null ? null : Path.GetFullPath(selfPath); http = new Http(url);
        }

        public static string InstalledVersion(string gameDir)
        {
            try { return Manifest.Load(File.ReadAllBytes(Path.Combine(Path.Combine(gameDir, DataDir), "installed.bin"))).Version; }
            catch (Exception) { return ""; }
        }

        public static bool Pending(string gameDir) { return File.Exists(Path.Combine(Path.Combine(gameDir, DataDir), "pending.bin")); }

        public void Cancel() { http.Cancel = true; }
        string F(string n) { return Path.Combine(data, n); }
        void Stop() { if (http.Cancel) throw new OperationCanceledException(); }

        /// 有没有新版本。只取几十个字节
        public bool Check()
        {
            Remote = Latest.Parse(Encoding.UTF8.GetString(http.Get("latest.txt")));
            if (!File.Exists(F("installed.bin"))) return true;
            byte[] b = File.ReadAllBytes(F("installed.bin")); return Util.Hex(Util.Hash(b, 0, b.Length)) != Remote.Sha;
        }

        public string Notes()
        {
            return Remote == null || Remote.Notes.Length == 0 ? "" : Encoding.UTF8.GetString(http.Get(Remote.Notes));
        }

        /// 更新到服务器上的版本。confirm(要下载多少) 返回 false 就停下。verify：不信本机的清单，逐个文件核对。
        /// 返回实际下载了多少；没有要改的返回 -1
        public long Run(bool verify, Func<long, bool> confirm)
        {
            try
            {
                Directory.CreateDirectory(data);
                bool resumed = Pending(root); if (resumed) Apply();
                Progress("正在检查更新", 0, 0);
                if (!Check() && !verify) return resumed ? 0 : -1;
                Plan p = MakePlan(verify); if (p.Change.Count == 0 && Same(p)) return -1;
                List<Chunk> need = Needed(p); long size = 0, raw = 0, build = 0;
                foreach (Chunk c in need) { size += c.Stored; raw += c.Size; }
                foreach (Entry f in p.Change) build += f.Size;
                if (!confirm(size)) throw new OperationCanceledException();
                Room(raw + build);
                string cache = F("download_" + Remote.Sha.Substring(0, 16) + ".dat");
                foreach (string f in Directory.GetFiles(data, "download_*.dat")) if (Path.GetFullPath(f) != Path.GetFullPath(cache)) Util.Remove(f);
                Download(p, need, cache, size);
                Assemble(p);
                // 从这里起，新文件都已经拼好、核对过。先记下来，中途断电的话下次打开接着换
                File.WriteAllBytes(F("pending.tmp"), p.Raw); Util.Remove(F("pending.bin")); File.Move(F("pending.tmp"), F("pending.bin"));
                Apply();
                return size;
            }
            catch (UnauthorizedAccessException e) { throw new UpdateError("没有权限改游戏文件夹。请先关掉游戏；如果游戏放在 Program Files 里，换个位置再试。", e); }
            catch (IOException e) { throw new UpdateError("读写文件时出错：" + e.Message + "\r\n请关掉游戏、检查硬盘空间后再试。", e); }
        }

        bool Same(Plan p)
        {
            if (File.Exists(F("installed.bin")) && Util.Same(File.ReadAllBytes(F("installed.bin")), p.Raw)) return true;
            if (!File.Exists(F("installed.bin"))) { File.WriteAllBytes(F("installed.bin"), p.Raw); return true; }
            return false;
        }

        Plan MakePlan(bool verify)
        {
            Plan p = new Plan(); p.Raw = http.Get(Remote.Manifest);
            if (Util.Hex(Util.Hash(p.Raw, 0, p.Raw.Length)) != Remote.Sha) throw new UpdateError("更新清单没有下载完整，请再试一次。");
            p.Next = Manifest.Load(p.Raw); Manifest was = null;
            if (!verify && File.Exists(F("installed.bin"))) { try { was = Manifest.Load(File.ReadAllBytes(F("installed.bin"))); } catch (UpdateError) { } }
            Dictionary<string, string> now = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

            if (was != null)
            {
                foreach (Entry f in was.Files)
                {
                    FileInfo i = new FileInfo(Util.Local(root, f.Path)); if (!i.Exists || i.Length != f.Size) continue;
                    long at = 0; now[f.Path] = was.Signature(f);
                    foreach (int c in f.Chunks) { Add(p, was.Chunks[c].Key, i.FullName, at, was.Chunks[c].Size); at += was.Chunks[c].Size; }
                }
            }
            else
            {
                // 没有清单（以前的压缩包，或者要修复）：把本机的文件现切一遍，能用的照样用
                long total = 0, done = 0; List<Entry> here = new List<Entry>();
                foreach (Entry f in p.Next.Files) { FileInfo i = new FileInfo(Util.Local(root, f.Path)); if (i.Exists) { total += i.Length; here.Add(f); } }
                foreach (Entry f in here)
                {
                    string path = Util.Local(root, f.Path); StringBuilder sig = new StringBuilder(); long at = 0;
                    using (FileStream s = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite, 1 << 16))
                        Chunker.Run(s, delegate(byte[] b, int off, int n)
                        {
                            Stop(); string k = Util.Hex(Util.Hash(b, off, n)); sig.Append(k); Add(p, k, path, at, n); at += n; done += n;
                            Progress("正在核对本机的文件", done, total);
                        });
                    now[f.Path] = sig.ToString();
                }
            }
            foreach (Entry f in p.Next.Files) { string sig; if (!now.TryGetValue(f.Path, out sig) || sig != p.Next.Signature(f)) p.Change.Add(f); }
            return p;
        }

        static void Add(Plan p, string key, string file, long at, int size)
        {
            if (p.Have.ContainsKey(key)) return;
            Place l = new Place(); l.File = file; l.Offset = at; l.Size = size; p.Have[key] = l;
        }

        static List<Chunk> Needed(Plan p)
        {
            Dictionary<string, Chunk> d = new Dictionary<string, Chunk>();
            foreach (Entry f in p.Change) foreach (int i in f.Chunks) { Chunk c = p.Next.Chunks[i]; if (!p.Have.ContainsKey(c.Key)) d[c.Key] = c; }
            List<Chunk> l = new List<Chunk>(d.Values);
            l.Sort(delegate(Chunk a, Chunk b) { return a.Pack != b.Pack ? a.Pack.CompareTo(b.Pack) : a.Offset.CompareTo(b.Offset); });
            return l;
        }

        void Room(long need)
        {
            long free; try { free = new DriveInfo(Path.GetPathRoot(root)).AvailableFreeSpace; } catch (Exception) { return; }
            need += 200L << 20;
            if (free < need) throw new UpdateError("硬盘空间不够：更新时需要 " + Util.SizeText(need) + "，现在只剩 " + Util.SizeText(free) + "。更新完会还回来。");
        }

        /// 数据包里挨着的块并成一次请求，四路同时下；下好的先放进 cache，断了下次接着来
        void Download(Plan p, List<Chunk> need, string cache, long size)
        {
            if (need.Count == 0) return;
            long raw = 0, done = 0; long[] slot = new long[need.Count];
            for (int i = 0; i < need.Count; i++) { slot[i] = raw; raw += need[i].Size; }
            using (FileStream f = new FileStream(cache, FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.Read, 1 << 16))
            {
                bool[] ok = new bool[need.Count];
                if (f.Length == raw)
                {
                    byte[] b = new byte[Chunker.Max];
                    for (int i = 0; i < need.Count; i++)
                    {
                        Stop(); f.Position = slot[i]; Util.ReadFull(f, b, 0, need[i].Size);
                        if (ok[i] = Util.Same(Util.Hash(b, 0, need[i].Size), need[i].Hash)) done += need[i].Stored;
                    }
                }
                else f.SetLength(raw);

                List<int[]> jobs = new List<int[]>();      // 第几块到第几块
                for (int i = 0; i < need.Count; )
                {
                    if (ok[i]) { i++; continue; }
                    int j = i; long end = need[i].Offset + need[i].Stored;
                    while (j + 1 < need.Count && !ok[j + 1] && need[j + 1].Pack == need[i].Pack && need[j + 1].Offset - end <= 32 << 10 && need[j + 1].Offset + need[j + 1].Stored - need[i].Offset <= 4 << 20) { j++; end = need[j].Offset + need[j].Stored; }
                    jobs.Add(new int[] { i, j }); i = j + 1;
                }

                object key = new object(); int next = 0; Exception fail = null; Progress("正在下载", done, size);
                ThreadStart work = delegate
                {
                    try
                    {
                        while (true)
                        {
                            int[] job; lock (key) { if (fail != null || next >= jobs.Count) return; job = jobs[next++]; }
                            Chunk a = need[job[0]], z = need[job[1]];
                            byte[] got = http.Range(p.Next.Packs[a.Pack], a.Offset, (int)(z.Offset + z.Stored - a.Offset));
                            for (int i = job[0]; i <= job[1]; i++)
                            {
                                byte[] b = Unpack(got, (int)(need[i].Offset - a.Offset), need[i]) ?? Again(p, need[i]);
                                lock (key) { f.Position = slot[i]; f.Write(b, 0, b.Length); done += need[i].Stored; Progress("正在下载", done, size); }
                            }
                        }
                    }
                    catch (Exception e) { lock (key) if (fail == null) fail = e; }
                };
                Thread[] t = new Thread[4];
                for (int i = 0; i < t.Length; i++) { t[i] = new Thread(work); t[i].IsBackground = true; t[i].Start(); }
                foreach (Thread x in t) x.Join();
                f.Flush();
                if (fail is OperationCanceledException) throw new OperationCanceledException();
                if (fail is UpdateError) throw new UpdateError(fail.Message, fail);
                if (fail != null) throw new IOException(fail.Message, fail);
            }
            for (int i = 0; i < need.Count; i++) Add(p, need[i].Key, cache, slot[i], need[i].Size);
        }

        /// 取出一块并核对；不对返回 null
        static byte[] Unpack(byte[] b, int off, Chunk c)
        {
            byte[] r = new byte[c.Size];
            if (c.Stored == c.Size) Buffer.BlockCopy(b, off, r, 0, c.Size);
            else
            {
                try { using (DeflateStream z = new DeflateStream(new MemoryStream(b, off, c.Stored), CompressionMode.Decompress)) Util.ReadFull(z, r, 0, c.Size); }
                catch (InvalidDataException) { return null; }
                catch (EndOfStreamException) { return null; }
            }
            return Util.Same(Util.Hash(r, 0, r.Length), c.Hash) ? r : null;
        }

        byte[] Again(Plan p, Chunk c)
        {
            for (int k = 0; k < 3; k++) { byte[] b = Unpack(http.Range(p.Next.Packs[c.Pack], c.Offset, c.Stored), 0, c); if (b != null) return b; }
            throw new UpdateError("下载到的内容不对，请稍后再试。如果一直这样，请告诉作者。");
        }

        /// 新文件全部先在 staging 里拼好，游戏原来的文件这时还没动
        void Assemble(Plan p)
        {
            if (Directory.Exists(staging)) Directory.Delete(staging, true);
            long total = 0, done = 0; foreach (Entry f in p.Change) total += f.Size;
            Dictionary<string, FileStream> open = new Dictionary<string, FileStream>(); byte[] b = new byte[Chunker.Max];
            try
            {
                foreach (Entry f in p.Change)
                {
                    string to = Util.Local(staging, f.Path); Directory.CreateDirectory(Path.GetDirectoryName(to));
                    using (FileStream w = new FileStream(to, FileMode.Create, FileAccess.Write, FileShare.None, 1 << 16))
                    {
                        foreach (int i in f.Chunks)
                        {
                            Stop(); Chunk c = p.Next.Chunks[i]; Place l = p.Have[c.Key]; FileStream s; byte[] from = b;
                            if (!open.TryGetValue(l.File, out s)) s = open[l.File] = new FileStream(l.File, FileMode.Open, FileAccess.Read, FileShare.ReadWrite, 1 << 16);
                            s.Position = l.Offset; bool good = l.Size == c.Size;
                            if (good) { try { Util.ReadFull(s, b, 0, c.Size); good = Util.Same(Util.Hash(b, 0, c.Size), c.Hash); } catch (EndOfStreamException) { good = false; } }
                            if (!good) from = Again(p, c);      // 本机这一段被改过或坏了，单独补下
                            w.Write(from, 0, c.Size); done += c.Size; Progress("正在合成新文件", done, total);
                        }
                        w.Flush(true);
                    }
                }
            }
            finally { foreach (FileStream s in open.Values) s.Dispose(); }
        }

        /// 换上新文件。可以从任何一步断掉后重来：换过的 staging 里就没有了
        void Apply()
        {
            byte[] raw = File.ReadAllBytes(F("pending.bin")); Manifest next = Manifest.Load(raw), was = null;
            if (File.Exists(F("installed.bin"))) { try { was = Manifest.Load(File.ReadAllBytes(F("installed.bin"))); } catch (UpdateError) { } }
            List<string> todo = new List<string>(); string mine = null; HashSet<string> keep = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (Entry f in next.Files)
            {
                keep.Add(f.Path); if (!File.Exists(Util.Local(staging, f.Path))) continue;
                if (self != null && string.Equals(Util.Local(root, f.Path), self, StringComparison.OrdinalIgnoreCase)) mine = f.Path; else todo.Add(f.Path);
            }
            // 先看有没有文件被占用，免得换到一半
            foreach (string f in todo)
            {
                string to = Util.Local(root, f); if (!File.Exists(to)) continue;
                File.SetAttributes(to, FileAttributes.Normal);
                try { using (new FileStream(to, FileMode.Open, FileAccess.ReadWrite, FileShare.None)) { } }
                catch (IOException e) { throw new UpdateError("新版本已经下载好了，但是游戏还开着。请关掉游戏，再点一次。", e); }
            }
            int n = 0;
            foreach (string f in todo) { Swap(f); Progress("正在替换文件", ++n, todo.Count); }
            if (was != null) foreach (Entry f in was.Files) if (!keep.Contains(f.Path) && !IsSelf(f.Path)) Util.Remove(Util.Local(root, f.Path));
            if (mine != null)
            {
                // 正在运行的程序不能删，但可以改名挪开
                if (File.Exists(self)) File.Move(self, F("old_" + DateTime.UtcNow.Ticks + ".exe"));
                Swap(mine); Restart = true;
            }
            File.WriteAllBytes(F("installed.tmp"), raw); Util.Remove(F("installed.bin")); File.Move(F("installed.tmp"), F("installed.bin"));
            Util.Remove(F("pending.bin")); Clean(root);
        }

        bool IsSelf(string rel) { return self != null && string.Equals(Util.Local(root, rel), self, StringComparison.OrdinalIgnoreCase); }

        void Swap(string rel)
        {
            string to = Util.Local(root, rel); Directory.CreateDirectory(Path.GetDirectoryName(to));
            Util.Remove(to); File.Move(Util.Local(staging, rel), to);
        }

        /// 收拾用完的临时文件；删不掉的（刚换下来的启动器还没退干净）下次再说
        public static void Clean(string gameDir)
        {
            string d = Path.Combine(gameDir, DataDir); if (!Directory.Exists(d) || Pending(gameDir)) return;
            foreach (string f in Directory.GetFiles(d, "old_*.exe")) { try { Util.Remove(f); } catch (Exception) { } }
            string id = ""; try { byte[] b = File.ReadAllBytes(Path.Combine(d, "installed.bin")); id = Util.Hex(Util.Hash(b, 0, b.Length)).Substring(0, 16); } catch (Exception) { }
            // 没下完的留着续传，只删已经装上的那一份
            if (id.Length > 0) try { Util.Remove(Path.Combine(d, "download_" + id + ".dat")); } catch (Exception) { }
            try { if (Directory.Exists(Path.Combine(d, "staging"))) Directory.Delete(Path.Combine(d, "staging"), true); } catch (Exception) { }
        }
    }
}
