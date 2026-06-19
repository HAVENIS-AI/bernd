import { ZoomIn, Check } from 'lucide-react';

interface FontSizeSelectorProps {
  currentScale: 'normal' | 'large' | 'huge';
  onScaleChange: (scale: 'normal' | 'large' | 'huge') => void;
}

export default function FontSizeSelector({ currentScale, onScaleChange }: FontSizeSelectorProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border-2 border-blue-200 p-5 max-w-6xl mx-auto my-6 flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Label section */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-blue-50 text-blue-800 rounded-xl">
          <ZoomIn className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-blue-900 tracking-tight">Schriftgröße anpassen</h2>
          <p className="text-gray-600 text-base">Ist Ihnen die Schrift zu klein? Wählen Sie hier ein passendes Format:</p>
        </div>
      </div>

      {/* Big selector buttons */}
      <div className="flex flex-wrap gap-3 w-full md:w-auto">
        <button
          onClick={() => onScaleChange('normal')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold transition-all border-3 text-lg ${
            currentScale === 'normal'
              ? 'bg-blue-600 text-white border-blue-700 shadow-md ring-2 ring-blue-300'
              : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
          }`}
          aria-label="Schriftgröße normal einstellen"
        >
          {currentScale === 'normal' && <Check className="w-5 h-5 stroke-[3]" />}
          <span>[A] Normal</span>
        </button>

        <button
          onClick={() => onScaleChange('large')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold transition-all border-3 text-xl ${
            currentScale === 'large'
              ? 'bg-blue-600 text-white border-blue-700 shadow-lg ring-2 ring-blue-300'
              : 'bg-gray-50 text-gray-800 border-blue-100 hover:bg-gray-100'
          }`}
          aria-label="Schriftgröße groß einstellen"
        >
          {currentScale === 'large' && <Check className="w-5.5 h-5.5 stroke-[3]" />}
          <span>[A+] Groß</span>
        </button>

        <button
          onClick={() => onScaleChange('huge')}
          className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold transition-all border-3 text-2xl ${
            currentScale === 'huge'
              ? 'bg-blue-600 text-white border-blue-700 shadow-xl ring-3 ring-blue-300'
              : 'bg-white text-blue-900 border-blue-200 hover:bg-gray-50'
          }`}
          aria-label="Schriftgröße sehr groß einstellen"
        >
          {currentScale === 'huge' && <Check className="w-6 h-6 stroke-[3]" />}
          <span>[A++] Sehr groß</span>
        </button>
      </div>
    </div>
  );
}
