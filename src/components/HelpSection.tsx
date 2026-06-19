import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, AlertCircle, Info } from 'lucide-react';
import { BARRIEREFREIHEITS_HILFE } from '../data';

interface HelpSectionProps {
  fontSizeClass: string;
}

export default function HelpSection({ fontSizeClass }: HelpSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleHelp = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border-2 border-blue-200 p-6 md:p-8 max-w-6xl mx-auto my-6">
      {/* Header section of Help */}
      <div className="flex items-center gap-3.5 border-b-2 border-gray-100 pb-4 mb-6">
        <div className="p-3 bg-blue-100 text-blue-900 rounded-full">
          <HelpCircle className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-blue-900 tracking-tight font-display">
            💡 Hilfe & einfache Anleitung
          </h2>
          <p className="text-gray-600 text-base mt-0.5">
            Hier klären wir die wichtigsten Fragen für Sie. Klicken Sie einfach auf das Thema, das Sie interessiert!
          </p>
        </div>
      </div>

      {/* Accordion Questions */}
      <div className="space-y-4">
        {BARRIEREFREIHEITS_HILFE.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`rounded-xl border-2 transition-all ${
                isOpen ? 'border-blue-600 bg-blue-50/50' : 'border-gray-200 hover:border-blue-300 bg-gray-50/50'
              }`}
            >
              <button
                onClick={() => toggleHelp(index)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-blue-900 text-lg md:text-xl transition-all"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-blue-600 font-mono text-2xl">{index + 1}.</span>
                  <span className="leading-tight">{item.title}</span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-7 h-7 text-blue-600 shrink-0" />
                ) : (
                  <ChevronDown className="w-7 h-7 text-gray-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="p-5 pt-0 border-t-2 border-gray-100 bg-white rounded-b-xl">
                  <p className={`text-gray-700 leading-relaxed mt-4 ${fontSizeClass}`}>
                    {item.text}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Senior Safety Note */}
      <div className="bg-emerald-50 rounded-xl border-2 border-emerald-200 p-5 mt-6 flex items-start gap-4">
        <div className="p-2 bg-emerald-100 text-emerald-800 rounded-full shrink-0">
          <Info className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-emerald-900 font-bold text-lg">Ein Versprechen an Sie, Bernt:</h4>
          <p className="text-emerald-800 text-sm md:text-base mt-0.5 leading-relaxed">
            Auf dieser Internetseite gibt es <strong>keine Werbung, keine Bezahl-Abonnements</strong> und <strong>keine versteckten Gebühren</strong>. Alle gezeigten Links verweisen auf die kostenfreien Webseiten der öffentlich-rechtlichen Sender in Deutschland. Sie können sich beruhigt umschauen!
          </p>
        </div>
      </div>
    </div>
  );
}
