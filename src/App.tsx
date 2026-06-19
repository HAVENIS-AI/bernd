import { useState } from 'react';
import Header from './components/Header';
import FontSizeSelector from './components/FontSizeSelector';
import MatchList from './components/MatchList';
import HighlightList from './components/HighlightList';
import HighlightDetail from './components/HighlightDetail';
import HelpSection from './components/HelpSection';
import SmartTvGuide from './components/SmartTvGuide';
import { TODAY_MATCHES, HIGHLIGHT_MATCHES } from './data';
import { HighlightMatch } from './types';
import { Tv, Award, HelpCircle, Info, Heart, Tv2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [fontSizeScale, setFontSizeScale] = useState<'normal' | 'large' | 'huge'>('large'); // default to large for Bernt!
  const [activeTab, setActiveTab] = useState<'today' | 'highlights' | 'help' | 'smarttv'>('today');
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightMatch | null>(null);

  // Maps scale to readable paragraph styles
  const fontSizeClassMap = {
    normal: 'text-base md:text-lg text-gray-700 leading-relaxed',
    large: 'text-xl md:text-2xl text-gray-800 leading-relaxed font-medium',
    huge: 'text-2xl md:text-3xl text-gray-950 leading-relaxed font-bold',
  };

  const currentSizeClass = fontSizeClassMap[fontSizeScale];

  const handleSelectHighlight = (match: HighlightMatch) => {
    setSelectedHighlight(match);
    // Automatically scroll to top so Bernt doesn't get disoriented
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHighlights = () => {
    setSelectedHighlight(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-sky-50/50 flex flex-col justify-between selection:bg-blue-200">
      {/* Top Welcome Header bar */}
      <Header fontSizeClass={currentSizeClass} />

      {/* Font scale options */}
      <FontSizeSelector currentScale={fontSizeScale} onScaleChange={setFontSizeScale} />

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 pb-16 flex-grow w-full">
        <AnimatePresence mode="wait">
          {selectedHighlight ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <HighlightDetail
                match={selectedHighlight}
                onBack={handleBackToHighlights}
                fontSizeClass={currentSizeClass}
              />
            </motion.div>
          ) : (
            <motion.div
              key="tabs-and-lists"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Giant Navigation Tabs specifically made for easy thumb clicking */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-blue-900/10 p-2 rounded-2xl border-2 border-blue-200">
                <button
                  onClick={() => setActiveTab('today')}
                  className={`py-5 px-6 rounded-xl font-extrabold text-lg md:text-xl flex items-center justify-center gap-3 transition-all border-b-4 ${
                    activeTab === 'today'
                      ? 'bg-blue-600 text-white border-blue-800 shadow-md transform -translate-y-0.5'
                      : 'bg-white hover:bg-gray-50 text-blue-900 border-gray-300'
                  }`}
                  aria-label="Heutige Live-Spiele anzeigen"
                >
                  <Tv className="w-7 h-7 shrink-0" />
                  <span>1. Heutige Live-Spiele</span>
                </button>

                <button
                  onClick={() => setActiveTab('highlights')}
                  className={`py-5 px-6 rounded-xl font-extrabold text-lg md:text-xl flex items-center justify-center gap-3 transition-all border-b-4 ${
                    activeTab === 'highlights'
                      ? 'bg-blue-600 text-white border-blue-800 shadow-md transform -translate-y-0.5'
                      : 'bg-white hover:bg-gray-50 text-blue-900 border-gray-300'
                  }`}
                  aria-label="Highlights vergangener Spiele anzeigen"
                >
                  <Award className="w-7 h-7 shrink-0" />
                  <span>2. Spiel-Highlights</span>
                </button>

                <button
                  onClick={() => setActiveTab('help')}
                  className={`py-5 px-6 rounded-xl font-extrabold text-lg md:text-xl flex items-center justify-center gap-3 transition-all border-b-4 ${
                    activeTab === 'help'
                      ? 'bg-blue-600 text-white border-blue-800 shadow-md transform -translate-y-0.5'
                      : 'bg-white hover:bg-gray-50 text-blue-900 border-gray-300'
                  }`}
                  aria-label="Hilfe und Anleitung anzeigen"
                >
                  <HelpCircle className="w-7 h-7 shrink-0" />
                  <span>3. Hilfe & Anleitung</span>
                </button>

                <button
                  onClick={() => setActiveTab('smarttv')}
                  className={`py-5 px-6 rounded-xl font-extrabold text-lg md:text-xl flex items-center justify-center gap-3 transition-all border-b-4 ${
                    activeTab === 'smarttv'
                      ? 'bg-blue-600 text-white border-blue-800 shadow-md transform -translate-y-0.5'
                      : 'bg-white hover:bg-gray-50 text-blue-900 border-gray-300'
                  }`}
                  aria-label="Smart TV im Wohnzimmer einrichten"
                >
                  <Tv2 className="w-7 h-7 shrink-0 text-amber-500 animate-pulse" />
                  <span>4. Wohnzimmer Smart-TV</span>
                </button>
              </div>

              {/* Dynamic list rendering */}
              <div className="pt-2">
                {activeTab === 'today' && (
                  <MatchList matches={TODAY_MATCHES} fontSizeClass={currentSizeClass} />
                )}

                {activeTab === 'highlights' && (
                  <HighlightList
                    matches={HIGHLIGHT_MATCHES}
                    onSelectMatch={handleSelectHighlight}
                    fontSizeClass={currentSizeClass}
                  />
                )}

                {activeTab === 'help' && (
                  <HelpSection fontSizeClass={currentSizeClass} />
                )}

                {activeTab === 'smarttv' && (
                  <SmartTvGuide fontSizeClass={currentSizeClass} />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer bar */}
      <footer className="bg-blue-950 text-blue-200 border-t-4 border-blue-400 py-8 px-4 text-center">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Heart className="w-6 h-6 text-red-500 fill-current" />
            <span className="font-bold text-base md:text-lg">Speziell angefertigt für Bernt</span>
          </div>
          <p className="text-sm md:text-base text-blue-300 max-w-md md:text-right leading-relaxed">
            Dieses Portal ist vollständig werbefrei und barrierefrei optimiert. Alle Links verweisen direkt auf anmeldefreie, kostenlose offizielle Live-Streams.
          </p>
        </div>
      </footer>
    </div>
  );
}
