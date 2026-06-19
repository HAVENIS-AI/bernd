import { HighlightMatch } from '../types';
import { Award, Clock, ArrowRight, Play } from 'lucide-react';

interface HighlightListProps {
  matches: HighlightMatch[];
  onSelectMatch: (match: HighlightMatch) => void;
  fontSizeClass: string;
}

export default function HighlightList({ matches, onSelectMatch, fontSizeClass }: HighlightListProps) {
  return (
    <div className="space-y-6">
      {/* List Header */}
      <div className="bg-white rounded-2xl shadow-sm border-2 border-blue-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-blue-900 font-display">
            🎥 Spiel-Highlights vergangenen Spiele
          </h3>
          <p className="text-gray-600 text-base mt-1">
            Wählen Sie ein beendetes Spiel aus, um Tore, Ereignisse und Spielzusammenfassungen nachzulesen.
          </p>
        </div>
      </div>

      {/* Grid of highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {matches.map((match) => (
          <div
            key={match.id}
            className="bg-white rounded-2xl shadow-sm border-2 border-blue-200 overflow-hidden hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between"
          >
            {/* Header / Date or status bar */}
            <div className="bg-blue-900 text-white px-5 py-3 flex items-center justify-between text-sm md:text-base font-bold">
              <span className="flex items-center gap-1.5 font-sans">
                <Clock className="w-4.5 h-4.5" />
                <span>{match.date}</span>
              </span>
              <span className="text-xs bg-blue-800 text-blue-100 uppercase py-1 px-2.5 rounded-md font-semibold font-mono">
                Beendet
              </span>
            </div>

            {/* Match contents */}
            <div className="p-6">
              {/* Competition */}
              <div className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-4">
                {match.competition}
              </div>

              {/* Match Teams and flags big */}
              <div className="flex items-center justify-between gap-2 py-2 border-b border-gray-100/60 pb-4 mb-4">
                {/* Home */}
                <div className="flex flex-col items-center flex-1 text-center">
                  <span className="text-5xl filter drop-shadow-sm mb-1 leading-none" role="img" aria-label={match.homeTeam}>
                    {match.homeFlag}
                  </span>
                  <span className="text-xl font-extrabold text-blue-900 line-clamp-1">{match.homeTeam}</span>
                </div>

                {/* Score */}
                <div className="px-4 py-2 bg-blue-950 text-white rounded-xl text-3xl font-extrabold tracking-widest font-mono shrink-0">
                  {match.score.home}:{match.score.away}
                </div>

                {/* Away */}
                <div className="flex flex-col items-center flex-1 text-center">
                  <span className="text-5xl filter drop-shadow-sm mb-1 leading-none" role="img" aria-label={match.awayTeam}>
                    {match.awayFlag}
                  </span>
                  <span className="text-xl font-extrabold text-blue-900 line-clamp-1">{match.awayTeam}</span>
                </div>
              </div>

              {/* Quick scorers list overview */}
              {match.scorers.length > 0 ? (
                <div className="space-y-1">
                  <span className="text-xs font-bold text-gray-400 uppercase">⚽ Tore</span>
                  <p className="text-gray-700 text-base font-semibold line-clamp-2">
                    {match.scorers.join(' • ')}
                  </p>
                </div>
              ) : (
                <p className="text-gray-500 italic text-base">Torloses Unentschieden (0:0)</p>
              )}
            </div>

            {/* Bottom action bar */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 mt-auto">
              <button
                onClick={() => onSelectMatch(match)}
                className="w-full py-3.5 px-6 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-lg flex items-center justify-center gap-2 shadow-sm whitespace-nowrap active:translate-y-0.5 border-b-4 border-blue-800 transition-all cursor-pointer"
                aria-label={`Rückblick für ${match.homeTeam} gegen ${match.awayTeam} ansehen`}
              >
                <Award className="w-5.5 h-5.5" />
                <span>Spielrückblick ansehen</span>
                <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
