// 发布工具：package_windows.bat 打包完自动调用。
// publish.exe <打包好的 Windows 文件夹> <Update 文件夹> <CHANGELOG.txt> <update_url.txt>
using System;
using System.IO;

namespace SilentValley
{
    static class Program
    {
        static int Main(string[] a)
        {
            if (a.Length != 4) { Console.WriteLine("publish <game folder> <update folder> <CHANGELOG.txt> <update_url.txt>"); return 2; }
            try
            {
                Publisher.Result r = Publisher.Run(a[0], a[1], a[2], File.Exists(a[3]) ? File.ReadAllText(a[3]).Trim() : "", Console.WriteLine);
                Console.WriteLine();
                Console.WriteLine("Version " + r.Version + ", game size " + Util.SizeText(r.TotalBytes));
                if (r.Unchanged) { Console.WriteLine("Nothing changed since the last release. No upload needed."); return 0; }
                Console.WriteLine((r.First ? "First release, new data: " : "Changed since the last release: ") + Util.SizeText(r.NewBytes));
                if (r.Unused.Count > 0) Console.WriteLine("No longer needed on the server: " + string.Join(", ", r.Unused.ToArray()));
                return 0;
            }
            catch (Exception e) { Console.WriteLine("[X] " + e.Message); return 1; }
        }
    }
}
