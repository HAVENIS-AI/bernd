import { useState, useEffect } from 'react';
import { TodayMatch } from '../types';
import { Play, Tv, AlertCircle, RefreshCw, Search, CheckCircle, Bell, BellRing, Volume2, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MatchListProps {
  matches: TodayMatch[];
  fontSizeClass: string;
}

export default function MatchList({ matches, fontSizeClass }: MatchListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showLiveOnly, setShowLiveOnly] = useState(false);
  
  // Bernt's custom set reminders
  const [remindedMatchIds, setRemindedMatchIds] = useState<string[]>(['t-3']);
  const [showSimulatedBanner, setShowSimulatedBanner] = useState(false);
  const [simulatedMatch, setSimulatedMatch] = useState<TodayMatch | null>(null);

  // Sorting matches chronologically by time
  const sortedMatches = [...matches].sort((a, b) => {
    return a.time.localeCompare(b.time);
  });

  // Filtering matches based on search & live toggle
  const filteredMatches = sortedMatches.filter((match) => {
    const matchesSearch =
      match.homeTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.awayTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.competition.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (showLiveOnly) {
      return matchesSearch && match.isLive;
    }
    return matchesSearch;
  });

  const toggleReminder = (matchId: string) => {
    if (remindedMatchIds.includes(matchId)) {
      setRemindedMatchIds(remindedMatchIds.filter(id => id !== matchId));
    } else {
      setRemindedMatchIds([...remindedMatchIds, matchId]);
    }
  };

  const triggerSimulation = (match: TodayMatch) => {
    setSimulatedMatch(match);
    setShowSimulatedBanner(true);
    // Smooth scroll to top to see critical alert
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Interactive alarm testing warning for Bernt */}
      <AnimatePresence>
        {showSimulatedBanner && simulatedMatch && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="bg-amber-50 rounded-2xl border-4 border-amber-500 p-6 shadow-xl max-w-6xl mx-auto space-y-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-amber-200 pb-3">
              <div className="flex items-center gap-3">
                <span className="text-4xl animate-bounce">⏰</span>
                <div>
                  <h4 className="text-2xl font-extrabold text-amber-900 font-display">
                    SANFTER WECKER AKTIV: Anstoß steht kurz bevor!
                  </h4>
                  <p className="text-amber-800 text-base font-semibold">
                    Simuliertes Signal für Bernt
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowSimulatedBanner(false)}
                className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-extrabold rounded-xl text-base transition-all border-b-4 border-amber-800 cursor-pointer"
              >
                Signal ausschalten (Gelesen ✓)
              </button>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-6 bg-white p-5 rounded-xl border border-amber-100">
              <span className="text-5xl filter drop-shadow">
                {simulatedMatch.homeFlag} vs {simulatedMatch.awayFlag}
              </span>
              <div className="flex-1 text-left">
                <p className={`text-gray-900 font-bold ${fontSizeClass}`}>
                  Lieber Bernt! Das Spiel <strong className="text-blue-900">{simulatedMatch.homeTeam} gegen {simulatedMatch.awayTeam}</strong> beginnt gleich in wenigen Minuten auf <strong>{simulatedMatch.tvStation}</strong>!
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-3">
                  <a
                    href={simulatedMatch.streamUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-base flex items-center gap-2 shadow transition-all"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <span>Jetzt Stream starten</span>
                  </a>
                  <span className="text-gray-600 font-bold text-sm bg-gray-100 py-1.5 px-3.5 rounded-lg border">
                    Kanal: {simulatedMatch.streamName}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Intro and Filters */}
      <div className="bg-white rounded-2xl shadow-sm border-2 border-blue-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-blue-900 font-display">
            📺 Heutige Live-Übertragungen
          </h3>
          <p className="text-gray-600 text-base mt-1">
            Hier sehen Sie alle heutigen Spiele der Fußball-Weltmeisterschaft, nach der Uhrzeit geordnet.
          </p>
        </div>

        {/* Filter controls with big layouts */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              placeholder="Land oder Team suchen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl font-medium text-lg w-full sm:w-64 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400 bg-gray-50 bg-white"
              aria-label="Nach Ländern suchen"
            />
          </div>

          {/* Live toggle button */}
          <button
            onClick={() => setShowLiveOnly(!showLiveOnly)}
            className={`px-5 py-3 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2 border-2 cursor-pointer ${
              showLiveOnly
                ? 'bg-red-50 text-red-700 border-red-300 shadow-sm'
                : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
            }`}
          >
            <span className={`w-3 h-3 rounded-full ${showLiveOnly ? 'bg-red-600 animate-ping' : 'bg-gray-400'}`}></span>
            <span>Nur Live-Spiele anzeigen</span>
          </button>
        </div>
      </div>

      {/* Match cards */}
      {filteredMatches.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-500 font-medium text-xl">Keine Spiele gefunden, die zu Ihrer Suche passen.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setShowLiveOnly(false);
            }}
            className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-lg transition-all cursor-pointer"
          >
            Zurücksetzen & alle Spiele zeigen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredMatches.map((match) => {
            const isMatchLive = match.isLive;
            const hasReminder = remindedMatchIds.includes(match.id);
            const startsSoon = match.startsSoon;

            return (
              <motion.div
                key={match.id}
                layoutId={match.id}
                className={`bg-white rounded-2xl shadow-sm border-2 overflow-hidden transition-all ${
                  isMatchLive 
                    ? 'border-red-400 shadow-md ring-2 ring-red-50' 
                    : startsSoon 
                      ? 'border-amber-400 shadow-md ring-2 ring-amber-50' 
                      : 'border-blue-200 hover:border-blue-400'
                }`}
              >
                {/* Special startsSoon Banner */}
                {startsSoon && (
                  <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-5 py-3 flex items-center justify-between text-base md:text-lg font-bold border-b border-amber-600">
                    <span className="flex items-center gap-2">
                      <span className="text-xl animate-bounce">⏰</span>
                      <span><strong>VORSIGNAL FÜR BERNT:</strong> Dieses Spiel fängt gleich an! Noch <strong>{match.startsSoonMinutes} Minuten</strong> bis zum Anspiel!</span>
                    </span>
                    <button
                      onClick={() => triggerSimulation(match)}
                      className="bg-white text-amber-900 border border-amber-300 hover:bg-amber-50 text-xs px-3.5 py-1.5 rounded-lg font-extrabold uppercase shadow-sm cursor-pointer transition-all"
                    >
                      Signal testen 🔔
                    </button>
                  </div>
                )}

                {/* Ribbon details */}
                <div className={`px-5 py-2.5 flex items-center justify-between text-sm md:text-base font-bold ${
                  isMatchLive 
                    ? 'bg-red-600 text-white' 
                    : startsSoon 
                      ? 'bg-blue-900 text-amber-300' 
                      : 'bg-blue-900 text-blue-50'
                }`}>
                  <span className="flex items-center gap-1.5 uppercase tracking-wide">
                    {match.competition}
                  </span>
                  {isMatchLive ? (
                    <span className="bg-white text-red-600 text-xs px-2.5 py-1 rounded-full font-extrabold uppercase animate-pulse flex items-center gap-1">
                      ● LIVE • {match.liveMinute}
                    </span>
                  ) : startsSoon ? (
                    <span className="bg-amber-500 text-blue-950 font-black text-xs px-2.5 py-1 rounded-full uppercase animate-pulse">
                      ⏰ GLEICH ANSTOSS • {match.time} Uhr
                    </span>
                  ) : (
                    <span className="bg-blue-800 text-blue-100 text-xs px-2.5 py-1 rounded-full uppercase">
                      Bevorstehend
                    </span>
                  )}
                </div>

                {/* Scoreboard and Teams */}
                <div className="p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1 flex flex-col md:flex-row items-center justify-around gap-4 md:gap-8">
                    {/* Home Team */}
                    <div className="flex flex-col items-center gap-2 text-center w-40">
                      <span className="text-6xl md:text-7xl filter drop-shadow-sm leading-none" role="img" aria-label={match.homeTeam}>
                        {match.homeFlag}
                      </span>
                      <span className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        {match.homeTeam}
                      </span>
                    </div>

                    {/* Time / Score Badge */}
                    <div className="flex flex-col items-center justify-center p-4 bg-gray-50 border-2 border-gray-200 rounded-2xl min-w-[140px] md:min-w-[170px] text-center shadow-inner">
                      {!isMatchLive ? (
                        <>
                          <span className="text-gray-400 font-bold text-xs uppercase tracking-wider mb-1">Anstoß um</span>
                          <span className="text-3xl md:text-4xl font-extrabold font-mono text-blue-900">{match.time} Uhr</span>
                        </>
                      ) : (
                        <>
                          <span className="text-red-500 font-extrabold text-xs uppercase tracking-wider mb-1 animate-pulse flex items-center gap-1 justify-center">
                            Spielstand LIVE
                          </span>
                          <div className="text-4xl md:text-5xl font-extrabold font-mono text-gray-900 tracking-tight">
                            {match.score?.home} : {match.score?.away}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Away Team */}
                    <div className="flex flex-col items-center gap-2 text-center w-40">
                      <span className="text-6xl md:text-7xl filter drop-shadow-sm leading-none" role="img" aria-label={match.awayTeam}>
                        {match.awayFlag}
                      </span>
                      <span className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        {match.awayTeam}
                      </span>
                    </div>
                  </div>

                  {/* Channel / Action Section */}
                  <div className="lg:w-80 shrink-0 flex flex-col gap-3.5 border-t-2 lg:border-t-0 lg:border-l-2 border-gray-100 pt-6 lg:pt-0 lg:pl-6">
                    <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                      <div className="flex items-center gap-2 text-blue-900 font-bold text-base md:text-lg mb-1">
                        <Tv className="w-5.5 h-5.5 text-blue-600 shrink-0" />
                        <span>Übertragung: {match.tvStation}</span>
                      </div>
                      <p className="text-gray-600 text-sm md:text-base leading-snug">
                        {match.streamName}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <a
                        href={match.streamUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-4 px-6 rounded-xl font-extrabold text-xl text-center shadow-md flex items-center justify-center gap-2 transition-all border-b-4 hover:brightness-105 active:translate-y-0.5 ${
                          isMatchLive
                            ? 'bg-gradient-to-r from-red-600 to-red-700 text-white border-red-800'
                            : startsSoon
                              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border-amber-850'
                              : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-blue-800'
                        }`}
                      >
                        <Play className="w-6 h-6 fill-current stroke-[2]" />
                        <span>{isMatchLive ? 'Jetzt Live mitschauen!' : 'Zum Stream-Kanal'}</span>
                      </a>

                      {/* Reminder button specifically for Bernt to toggle and secure kickoff */}
                      {!isMatchLive && (
                        <button
                          onClick={() => toggleReminder(match.id)}
                          className={`w-full py-2.5 px-4 rounded-lg font-bold text-base text-center border-2 flex items-center justify-center gap-2 transition-all cursor-pointer ${
                            hasReminder
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-sm'
                              : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {hasReminder ? (
                            <>
                              <BellRing className="w-5 h-5 text-emerald-600 animate-pulse" />
                              <span>✓ Wecker für Bernt gestellt</span>
                            </>
                          ) : (
                            <>
                              <Bell className="w-5 h-5 text-gray-400" />
                              <span>Wecker für dieses Spiel stellen</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {/* Simple Help hint */}
                    {match.customTip && (
                      <div className="text-gray-500 text-sm md:text-base italic leading-relaxed flex items-start gap-2 bg-gray-50 p-3 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                        <span>{match.customTip}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Simulated live score visual trigger */}
                {isMatchLive && (
                  <div className="bg-red-50 p-3 border-t border-red-100 flex items-center justify-between text-xs sm:text-sm font-semibold text-red-800">
                    <span className="flex items-center gap-1.5 pl-2 leading-none">
                      <RefreshCw className="w-4 h-4 text-red-600 animate-spin" />
                      <span>Der Spielstand aktualisiert sich sekündlich von selbst!</span>
                    </span>
                    <span className="bg-white py-1 px-3.5 rounded-full border border-red-200">
                      Kein Klick nötig
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
