using System;
using SilentValley;

static class ApplyProgram
{
    static int Main(string[] args)
    {
        if (args.Length != 2)
        {
            Console.WriteLine("apply <gameDir> <updateUrl>");
            return 2;
        }
        Updater u = new Updater(args[0], args[1], null);
        string lastStage = "";
        u.Progress = (stage, done, total) =>
        {
            if (stage != lastStage)
            {
                lastStage = stage;
                Console.WriteLine("Stage: " + stage + (total > 0 ? " (" + Util.SizeText(total) + ")" : ""));
            }
        };
        long got = u.Run(false, size => { Console.WriteLine("Confirmed download: " + Util.SizeText(size)); return true; });
        Console.WriteLine("Update complete! Remote version=" + (u.Remote != null ? u.Remote.Version : "?") + ", downloaded=" + (got >= 0 ? Util.SizeText(got) : "already latest"));
        return 0;
    }
}
