import { Sparkles, Clock, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  fontSizeClass: string;
}

export default function Header({ fontSizeClass }: HeaderProps) {
  // Let's format today's date in a very clear, readable German format
  const todayString = 'Freitag, 19. Juni 2026';

  return (
    <header className="bg-blue-900 text-white shadow-md border-b-4 border-blue-400">
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo and Big Text Greeting */}
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white text-blue-900 rounded-full shadow-inner hidden sm:flex shrink-0">
            <Sparkles className="w-10 h-10 animate-pulse text-blue-700" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-blue-500 text-white text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-blue-300">
                Für Bernt persönlich
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display mt-1">
              Bernts Fußball-Ecke
            </h1>
            <p className="text-blue-100 text-lg md:text-xl mt-1 max-w-xl">
              Hallo Bernt! Ihr einfaches, werbefreies Portal für heutige Live-Streams und gestrige Höhepunkte.
            </p>
          </div>
        </div>

        {/* Date and info panel */}
        <div className="bg-blue-950 p-4 rounded-xl border border-blue-800 flex flex-col gap-2 shrink-0">
          <div className="flex items-center gap-2 text-blue-200">
            <Clock className="w-5 h-5 text-blue-400" />
            <span className="font-semibold text-base">Aktuelles Datum für Ihr Turnier:</span>
          </div>
          <div className="text-xl font-bold font-mono tracking-tight text-white drop-shadow-sm">
            {todayString}
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400 text-sm mt-0.5">
            <ShieldCheck className="w-5 h-5" />
            <span>Sichere, offizielle Links & Werbefrei</span>
          </div>
        </div>
      </div>
    </header>
  );
}
