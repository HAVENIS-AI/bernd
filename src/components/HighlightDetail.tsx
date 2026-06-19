import { HighlightMatch } from '../types';
import { ArrowLeft, Play, AlertCircle, Volume2, Calendar, Award, CheckCircle, Shield } from 'lucide-react';
import { useState } from 'react';

interface HighlightDetailProps {
  match: HighlightMatch;
  onBack: () => void;
  fontSizeClass: string;
}

export default function HighlightDetail({ match, onBack, fontSizeClass }: HighlightDetailProps) {
  const [isPlayingSimulated, setIsPlayingSimulated] = useState(false);
  const [simulatedCommentary, setSimulatedCommentary] = useState<string | null>(null);

  const startSimulatedHighlights = () => {
    setIsPlayingSimulated(true);
    setSimulatedCommentary('Kompiliere Videoübertragung... Höhepunkte starten!');
    
    // Simulate some commentary progress as a playful interactive highlight reel
    setTimeout(() => {
      setSimulatedCommentary('Einmarsch der Mannschaften im bebenden Stadion... Hymnen erklingen! 🎶');
    }, 2000);
    
    setTimeout(() => {
      setSimulatedCommentary('Anpfiff! Erste Großchance für ' + match.homeTeam + ' nach wenigen Minuten.');
    }, 5000);

    setTimeout(() => {
      if (match.scorers.length > 0) {
        setSimulatedCommentary('Torschuss! Sensationelle Spielszene zum Tor von ' + match.scorers[0]);
      } else {
        setSimulatedCommentary('Großartige Rettungsjagd auf der Torlinie verhindert den ersten Treffer.');
      }
    }, 9000);

    setTimeout(() => {
      setSimulatedCommentary('Abpfiff! Was für ein packendes Spiel. Unten finden Sie den genauen Ablauf.');
    }, 14000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 px-6 py-4 bg-white hover:bg-gray-100 text-blue-900 border-2 border-blue-900 font-extrabold rounded-xl text-lg shadow-sm transition-all focus:ring-4 focus:ring-blue-100 cursor-pointer"
        aria-label="Zurück zur Liste aller Highlights gehen"
      >
        <ArrowLeft className="w-6 h-6 stroke-[3]" />
        <span>← Zurück zur Spielübersicht</span>
      </button>

      {/* Main Stats Card */}
      <div className="bg-white rounded-3xl shadow-md border-2 border-blue-200 overflow-hidden">
        {/* Header bar */}
        <div className="bg-blue-900 text-white p-5 flex flex-wrap items-center justify-between gap-4 border-b-4 border-blue-400">
          <div className="flex items-center gap-2 text-base md:text-lg">
            <Calendar className="w-5.5 h-5.5 text-blue-300" />
            <span>{match.date}</span>
          </div>
          <span className="bg-blue-800 text-blue-100 font-bold px-3 py-1.5 rounded-lg text-sm uppercase">
            {match.competition}
          </span>
        </div>

        {/* Score and flag display */}
        <div className="p-6 md:p-10 bg-gradient-to-b from-blue-50/40 to-white text-center border-b border-gray-100">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
            {/* Home */}
            <div className="flex flex-col items-center gap-2 w-48">
              <span className="text-7xl filter drop-shadow-md leading-none" role="img" aria-label={match.homeTeam}>
                {match.homeFlag}
              </span>
              <span className="text-2xl md:text-3xl font-extrabold text-blue-900 leading-tight">
                {match.homeTeam}
              </span>
            </div>

            {/* Score box */}
            <div className="p-5 bg-blue-950 text-white rounded-2xl min-w-[150px] shadow-lg border-2 border-blue-400">
              <div className="text-sm font-semibold uppercase text-blue-300 tracking-widest mb-1">Endergebnis</div>
              <div className="text-5xl md:text-6xl font-extrabold font-mono tracking-wider">
                {match.score.home}:{match.score.away}
              </div>
            </div>

            {/* Away */}
            <div className="flex flex-col items-center gap-2 w-48">
              <span className="text-7xl filter drop-shadow-md leading-none" role="img" aria-label={match.awayTeam}>
                {match.awayFlag}
              </span>
              <span className="text-2xl md:text-3xl font-extrabold text-blue-900 leading-tight">
                {match.awayTeam}
              </span>
            </div>
          </div>

          {/* Scorer list under scoreboard */}
          {match.scorers.length > 0 ? (
            <div className="mt-8 pt-6 border-t border-gray-100 max-w-lg mx-auto">
              <div className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-3">⚽ Torschützen im Spiel</div>
              <ul className="space-y-1.5 text-lg md:text-xl font-semibold text-gray-800">
                {match.scorers.map((scorer, i) => (
                  <li key={i} className="flex items-center justify-center gap-2">
                    <span className="text-emerald-600">⚽</span>
                    <span>{scorer}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-8 text-semibold text-gray-500 text-lg">
              Keine Tore gefallen — Endstand unentschieden 0:0.
            </div>
          )}
        </div>

        {/* Video simulation center */}
        <div className="p-6 md:p-8 bg-gray-900 text-white">
          <h3 className="text-xl font-bold font-display text-blue-300 flex items-center gap-2 mb-4">
            <Play className="w-5.5 h-5.5" />
            <span>Digitaler Video-Spielrückblick</span>
          </h3>

          <div className="relative aspect-video max-w-2xl mx-auto rounded-2xl bg-black border-2 border-gray-800 flex flex-col items-center justify-center p-6 text-center overflow-hidden shadow-inner group">
            {/* Stadium placeholder visual */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 via-green-950 to-black pointer-events-none"></div>
            
            {/* Field lines representation */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-white/10 pointer-events-none"></div>

            {!isPlayingSimulated ? (
              <div className="relative z-10 flex flex-col items-center gap-4">
                <button
                  onClick={startSimulatedHighlights}
                  className="w-20 h-20 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all border-4 border-white cursor-pointer"
                  aria-label="Video-Zusammenfassung starten"
                >
                  <Play className="w-9 h-9 fill-current stroke-[2] translate-x-0.5" />
                </button>
                <div>
                  <h4 className="text-2xl font-extrabold text-white">Höhepunkte starten</h4>
                  <p className="text-gray-400 text-base max-w-sm mt-1">
                    Klicken Sie auf den Kreis, um den Spielstand als animierten Text-Stream abzuspielen!
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative z-10 w-full flex flex-col items-center p-4">
                <div className="w-16 h-16 border-4 border-blue-400 border-t-white rounded-full animate-spin mb-4"></div>
                <div className="bg-blue-950 p-5 rounded-2xl border-2 border-blue-700 max-w-md shadow-2xl">
                  <div className="flex items-center justify-center gap-2 text-blue-400 text-sm font-bold uppercase tracking-wider mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                    <span>Live-Kommentar</span>
                  </div>
                  <p className="text-xl font-bold text-white transition-all duration-300 leading-relaxed md:text-2xl">
                    {simulatedCommentary}
                  </p>
                </div>
                
                <button
                  onClick={() => {
                    setIsPlayingSimulated(false);
                    setSimulatedCommentary(null);
                  }}
                  className="mt-6 text-sm text-gray-400 hover:text-white underline font-semibold cursor-pointer"
                >
                  Rückblick abbrechen & neu starten
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Text Recap / Editorial Summary */}
      <div className="bg-white rounded-3xl shadow-md border-2 border-blue-200 p-6 md:p-8">
        <h3 className="text-2xl font-bold text-blue-900 border-b-2 border-gray-100 pb-3 mb-4 font-display flex items-center gap-2">
          <Award className="w-7 h-7 text-blue-600" />
          <span>Ausführliche Zusammenfassung</span>
        </h3>
        <p className={`text-gray-800 leading-relaxed font-medium bg-blue-50/30 p-5 rounded-xl border border-blue-100/50 ${fontSizeClass}`}>
          {match.summary}
        </p>
      </div>

      {/* Match Timeline / Step-by-Step Ereignisse */}
      <div className="bg-white rounded-3xl shadow-md border-2 border-blue-200 p-6 md:p-8">
        <h3 className="text-2xl font-bold text-blue-900 border-b-2 border-gray-100 pb-3 mb-6 font-display flex items-center gap-2">
          <CheckCircle className="w-7 h-7 text-emerald-600" />
          <span>Wichtige Ereignisse der Partie</span>
        </h3>

        {/* Vertical timeline representation */}
        <div className="relative border-l-4 border-blue-100 ml-6 md:ml-10 space-y-8 py-2">
          {match.timeline.map((event, i) => {
            const isHome = event.team === 'home';
            const isAway = event.team === 'away';
            
            // Icon generator
            let iconText = '📝';
            if (event.type === 'goal') iconText = '⚽';
            if (event.type === 'card-yellow') iconText = '🟨';
            if (event.type === 'card-red') iconText = '🟥';
            if (event.type === 'sub') iconText = '🔄';

            return (
              <div key={i} className="relative pl-8 md:pl-10">
                {/* Timeline node */}
                <span className="absolute -left-6 top-0 w-11 h-11 rounded-full bg-blue-900 text-white font-extrabold font-mono text-base flex items-center justify-center border-4 border-white shadow-md">
                  {event.minute}
                </span>

                {/* Event Card */}
                <div className={`p-5 rounded-2xl border-2 transition-all ${
                  event.type === 'goal'
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100/70 pb-2 mb-2">
                    <span className="text-lg md:text-xl font-extrabold text-blue-950 flex items-center gap-2">
                      <span className="text-xl">{iconText}</span>
                      <span>{event.title}</span>
                    </span>
                    {(isHome || isAway) && (
                      <span className="bg-blue-100 text-blue-800 font-bold text-xs uppercase px-2.5 py-1 rounded-md">
                        {isHome ? match.homeTeam : match.awayTeam} ({isHome ? match.homeFlag : match.awayFlag})
                      </span>
                    )}
                  </div>
                  <p className={`text-gray-700 leading-relaxed font-medium ${fontSizeClass}`}>
                    {event.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
