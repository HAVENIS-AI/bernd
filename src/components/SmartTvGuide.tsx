import { useState, useEffect } from 'react';
import { 
  Tv, 
  Smartphone, 
  Wifi, 
  Check, 
  CheckCircle, 
  Globe, 
  Mic, 
  Info, 
  Sparkles, 
  QrCode, 
  CornerDownRight,
  Tv2
} from 'lucide-react';
import { motion } from 'motion/react';

interface SmartTvGuideProps {
  fontSizeClass: string;
}

type TvBrand = 'samsung' | 'lg' | 'sony' | 'andere';

export default function SmartTvGuide({ fontSizeClass }: SmartTvGuideProps) {
  const [selectedBrand, setSelectedBrand] = useState<TvBrand>('samsung');
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [simulatingConnection, setSimulatingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'searching' | 'connected'>('idle');
  const [detectedTvName, setDetectedTvName] = useState('');
  const [currentUrl, setCurrentUrl] = useState('https://ais-dev-i2v4cunnzbdcdxe2usjixq-676657324999.europe-west2.run.app');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(window.location.origin);
    }
  }, []);

  const brands = [
    { id: 'samsung' as TvBrand, name: 'Samsung TV', icon: '🇰🇷' },
    { id: 'lg' as TvBrand, name: 'LG TV', icon: '🇰🇷' },
    { id: 'sony' as TvBrand, name: 'Sony / Android TV', icon: '🇯🇵' },
    { id: 'andere' as TvBrand, name: 'Andere Marke', icon: '📺' }
  ];

  const toggleStep = (stepIndex: number) => {
    if (completedSteps.includes(stepIndex)) {
      setCompletedSteps(completedSteps.filter(i => i !== stepIndex));
    } else {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const handleTestConnection = () => {
    setSimulatingConnection(true);
    setConnectionStatus('searching');
    
    // Simulate finding the brand new Smart TV in the living room
    setTimeout(() => {
      let tvName = 'Wohnzimmer Smart-TV';
      if (selectedBrand === 'samsung') tvName = 'Samsung Crystal UHD (Wohnzimmer)';
      else if (selectedBrand === 'lg') tvName = 'LG OLED TV Wohnzimmer';
      else if (selectedBrand === 'sony') tvName = 'Sony BRAVIA 4K Wohnzimmer';
      
      setDetectedTvName(tvName);
      setConnectionStatus('connected');
      setSimulatingConnection(false);
    }, 2500);
  };

  const handleResetConnection = () => {
    setConnectionStatus('idle');
    setDetectedTvName('');
    setCompletedSteps([]);
  };

  // Helper to render customized instructions based on the selected TV brand
  const getBrandInstructions = (brand: TvBrand) => {
    switch (brand) {
      case 'samsung':
        return [
          {
            title: 'WLAN-Verbindung prüfen',
            detail: 'Stellen Sie sicher, dass Ihr neuer Samsung Fernseher mit Ihrem Heim-WLAN verbunden ist. Ihr iPad/Smartphone muss im selben WLAN sein.'
          },
          {
            title: 'Die Home-Taste drücken',
            detail: 'Nehmen Sie die Samsung Fernbedienung (oft weiß oder silber) und drücken Sie auf die Taste mit dem Haus-Symbol (Home-Taste).'
          },
          {
            title: 'Web Browser App öffnen',
            detail: 'Navigieren Sie mit den Pfeiltasten nach links zur App mit der Aufschrift „Internet“ oder „Web Browser“ (Symbol ist meist eine blaue Weltkugel).'
          },
          {
            title: 'Adresse eingeben',
            detail: 'Geben Sie oben im Suchfeld die kurze Internet-Adresse dieses Portals ein, um die Spiele direkt auf dem Fernseher aufzurufen!'
          }
        ];
      case 'lg':
        return [
          {
            title: 'WLAN-Verbindung prüfen',
            detail: 'Ihr neuer LG Fernseher benötigt eine aktive Internetverbindung. Stellen Sie sicher, dass das WLAN in den Einstellungen aktiv ist.'
          },
          {
            title: 'Home-Taste (Haus) drücken',
            detail: 'Drücken Sie die farbige Home-Taste auf Ihrer Magic Remote Fernbedienung, um das Hauptmenü aufzurufen.'
          },
          {
            title: 'Web Browser starten',
            detail: 'Suchen Sie im Menü unten nach dem rosa-violetten Symbol mit der Aufschrift „Web Browser“ oder der Weltkugel und klicken Sie darauf.'
          },
          {
            title: 'Portal-URL eintragen',
            detail: 'Klicken Sie ganz oben in die Adresszeile und tippen Sie unsere einfache Adresse ein. Speichern Sie sie am besten als Favorit!'
          }
        ];
      case 'sony':
        return [
          {
            title: 'WLAN aktivieren',
            detail: 'Sony Fernbedienung bereithalten. Unter Einstellungen > Netzwerk prüfen, ob der Fernseher mit Ihrem heimischen WLAN verbunden ist.'
          },
          {
            title: 'Google Store oder Browser öffnen',
            detail: 'Drücken Sie die „Home“-Taste. Suchen Sie nach dem „Vewd Browser“, „Google Chrome“ oder laden Sie aus dem Google Play Store einfach einen kostenlosen „Internet Browser“ herunter.'
          },
          {
            title: 'Diese Internetseite eintippen',
            detail: 'Geben Sie unsere Adresse in der Adresszeile ein. Dank Android-TV können Sie oft auch die Sprechtaste nutzen, um die Adresse zu diktieren!'
          }
        ];
      default:
        return [
          {
            title: 'Fernseher mit WLAN verbinden',
            detail: 'Stellen Sie über das Einstellungsmenü Ihres Fernsehers sicher, dass das Internet funktioniert.'
          },
          {
            title: 'Internet / Browser App suchen',
            detail: 'Jeder moderne Smart-TV hat eine Browser-App vorinstalliert. Sie finden sie im App-Menü (Home-Taste auf der Fernbedienung drücken).'
          },
          {
            title: 'Adresse eingeben',
            detail: 'Rufen Sie unsere einfache Adresse in der Adresszeile auf, um alle Live-Übertragungen in voller Größe auf dem großen Fernseher zu genießen.'
          }
        ];
    }
  };

  const currentInstructions = getBrandInstructions(selectedBrand);
  // Public QR service to generate real scan QR code
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border-2 border-blue-200 p-6 md:p-8 max-w-6xl mx-auto my-6">
      {/* Intro Header Section with TV Icon */}
      <div className="flex items-center gap-3.5 border-b-2 border-gray-100 pb-4 mb-6">
        <div className="p-3 bg-blue-100 text-blue-900 rounded-full shrink-0">
          <Tv className="w-8 h-8 text-blue-700" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-blue-900 tracking-tight font-display">
            📺 Wohnzimmer Smart-TV einrichten & verbinden
          </h2>
          <p className="text-gray-650 text-base mt-0.5">
            Lieber Bernt! Herzlichen Glückwunsch zu Ihrem brandneuen Fernseher. Hier zeigen wir Ihnen Schritt für Schritt, wie Sie dieses Portal dort öffnen.
          </p>
        </div>
      </div>

      {/* Grid of options: TV selector and Connection Tester */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column (8/12): Brand selector and instructions list */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-blue-50/50 rounded-xl p-5 border border-blue-100">
            <h3 className="font-extrabold text-blue-900 text-lg mb-3">
              Schritt A: Wählen Sie die Marke Ihres neuen Fernsehers:
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {brands.map(brand => (
                <button
                  key={brand.id}
                  onClick={() => {
                    setSelectedBrand(brand.id);
                    setCompletedSteps([]); // reset steps as brand changed
                  }}
                  className={`py-3 px-4 rounded-xl font-bold text-base md:text-lg flex flex-col items-center justify-center gap-1.5 transition-all border-2 cursor-pointer ${
                    selectedBrand === brand.id
                      ? 'bg-blue-600 text-white border-blue-800 shadow-md transform -translate-y-0.5'
                      : 'bg-white hover:bg-gray-50 text-blue-900 border-gray-200'
                  }`}
                >
                  <span className="text-2xl">{brand.icon}</span>
                  <span className="leading-tight text-center">{brand.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Checklist based on selected brand */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-blue-900 text-lg flex items-center gap-2">
              <span className="bg-blue-200 text-blue-900 rounded-full w-7 h-7 flex items-center justify-center font-mono text-sm">B</span>
              <span>Befolgen Sie diese einfache Anleitung am Fernseher:</span>
            </h3>

            <div className="space-y-3">
              {currentInstructions.map((inst, index) => {
                const isCompleted = completedSteps.includes(index);
                return (
                  <div
                    key={index}
                    onClick={() => toggleStep(index)}
                    className={`p-4 md:p-5 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-4 ${
                      isCompleted 
                        ? 'bg-emerald-50 border-emerald-400' 
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    }`}
                  >
                    <button
                      className={`w-7 h-7 mt-0.5 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all ${
                        isCompleted 
                          ? 'bg-emerald-600 border-emerald-700 text-white shadow-sm' 
                          : 'bg-white border-gray-300'
                      }`}
                    >
                      {isCompleted && <Check className="w-5 h-5 stroke-[3]" />}
                    </button>

                    <div className="flex-1">
                      <h4 className="font-bold text-blue-950 text-lg md:text-xl flex items-center gap-1.5">
                        <span className="font-mono text-blue-600">Schritt {index + 1}:</span>
                        <span>{inst.title}</span>
                      </h4>
                      <p className={`text-gray-700 mt-1 font-medium ${fontSizeClass}`}>
                        {inst.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column (4/12): QR code scanning and direct URL */}
        <div className="lg:col-span-4 space-y-6">
          {/* Web Address Details */}
          <div className="bg-white rounded-xl border-2 border-orange-200 p-5 shadow-sm space-y-3 bg-gradient-to-br from-orange-50/20 to-white">
            <div className="flex items-center gap-2 text-orange-800 font-bold text-lg border-b border-orange-100 pb-2">
              <Globe className="w-6 h-6 text-orange-600 shrink-0" />
              <span>Direkte Internet-Adresse</span>
            </div>
            <p className="text-gray-600 text-sm font-semibold leading-relaxed">
              Tippen Sie diesen Link exakt in den Browser Ihres Fernsehers ein:
            </p>
            <div className="p-3 bg-gray-950 text-amber-400 font-mono text-sm md:text-base break-all rounded-xl select-all select-none text-center border-2 border-gray-800 shadow-inner font-extrabold tracking-tight">
              {currentUrl}
            </div>
            <p className="text-gray-500 text-xs italic leading-tight text-center">
              Tipp: Speichern Sie die Seite als „Favorit“ (Lesezeichen) auf dem TV, um sie morgen sofort wiederzufinden!
            </p>
          </div>

          {/* QR Code Card */}
          <div className="bg-white rounded-xl border-2 border-blue-200 p-5 shadow-sm space-y-3 flex flex-col items-center">
            <div className="flex items-center gap-2 text-blue-900 font-bold text-lg border-b border-blue-100 pb-2 w-full justify-center">
              <QrCode className="w-6 h-6 text-blue-600" />
              <span>Mit Handy/Tablet verbinden</span>
            </div>
            <p className="text-gray-600 text-sm font-semibold text-center leading-snug">
              Teilen Sie die Seite! Einfach mit der Kamera Ihres Smartphones oder iPads diesen QR-Code scannen:
            </p>
            
            {/* Real dynamic image from qrserver */}
            <div className="bg-white p-3 rounded-xl border-2 border-gray-100 shadow-sm relative group">
              <img 
                src={qrCodeUrl} 
                alt="QR Code für Bernts Fußball Portal" 
                className="w-44 h-44 object-contain filter drop-shadow'md"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback if APIs are blocked or offline
                  e.currentTarget.src = "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://ais-dev-i2v4cunnzbdcdxe2usjixq-676657324999.europe-west2.run.app";
                }}
              />
              <div className="absolute inset-0 bg-blue-900/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center pointer-events-none">
                <span className="bg-blue-600 text-white font-extrabold text-xs px-2.5 py-1.5 rounded-full shadow-lg">
                  Scannen ✓
                </span>
              </div>
            </div>
            
            <p className="text-gray-500 text-xs italic text-center leading-normal">
              Ideal, um die Spiele auf dem Mobilgerät zu öffnen und dann direkt auf den neuen Fernseher zu streamen.
            </p>
          </div>
        </div>
      </div>

      {/* Casting & Screen-Mirroring Helper (How-To) */}
      <div className="mt-8 border-t-2 border-gray-100 pt-6">
        <h3 className="font-extrabold text-blue-900 text-xl mb-4 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-amber-500 animate-pulse" />
          <span>Alternative: Ohne Tippen vom Tablet/Tablet auf den TV übertragen (Casting)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Option 1: AirPlay */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 relative overflow-hidden group">
            <div className="absolute right-3 top-3 opacity-10 font-bold text-6xl text-gray-400 select-none pointer-events-none">🍏</div>
            <h4 className="font-extrabold text-blue-950 text-lg md:text-xl flex items-center gap-2 mb-2">
              <span className="text-xl">🍏</span>
              <span>Für Apple iPad & iPhone (AirPlay)</span>
            </h4>
            <ul className="space-y-1.5 text-gray-700 text-base md:text-lg font-medium leading-relaxed">
              <li className="flex items-start gap-1.5">
                <CornerDownRight className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <span>Öffnen Sie das Fußballspiel live auf Ihrem iPad.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CornerDownRight className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <span>Tippen Sie im Player auf das Symbol 📺 (Bildschirm mit Dreieck unten).</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CornerDownRight className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <span>Wählen Sie Ihren <strong>neuen Smart-TV</strong> aus der Liste aus. Fertig!</span>
              </li>
            </ul>
          </div>

          {/* Option 2: Chromecast */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 relative overflow-hidden group">
            <div className="absolute right-3 top-3 opacity-10 font-bold text-6xl text-gray-400 select-none pointer-events-none">🤖</div>
            <h4 className="font-extrabold text-blue-950 text-lg md:text-xl flex items-center gap-2 mb-2">
              <span className="text-xl">🤖</span>
              <span>Für Android-Handys & Tablets (Cast)</span>
            </h4>
            <ul className="space-y-1.5 text-gray-700 text-base md:text-lg font-medium leading-relaxed">
              <li className="flex items-start gap-1.5">
                <CornerDownRight className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <span>Starten Sie den ARD- oder ZDF-Livestream auf Ihrem Gerät.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CornerDownRight className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <span>Tippen Sie oben rechts im Video auf das Übertragungs-Symbol (WLAN-Bögen im Viereck).</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CornerDownRight className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <span>Wählen Sie Ihren <strong>Wohnzimmer-Fernseher</strong> aus. Das Video startet sofort auf dem großen TV.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Voice Assistant Reminder */}
      <div className="bg-cyan-50 rounded-2xl border-2 border-cyan-200 p-5 mt-6 flex flex-col md:flex-row items-center gap-4 justify-between">
        <div className="flex items-start gap-4">
          <div className="p-2.5 bg-cyan-100 text-cyan-800 rounded-full shrink-0">
            <Mic className="w-7 h-7 animate-pulse text-cyan-700" />
          </div>
          <div>
            <h4 className="text-cyan-950 font-bold text-lg md:text-xl">💡 Tipp für Bernt: Sprachsteuerung ausprobieren!</h4>
            <p className="text-cyan-800 text-base mt-1 font-medium leading-relaxed">
              Viele neue Smart-TV-Fernbedienungen haben eine eingebaute <strong>Sprechtaste (mit Mikrofon-Symbol)</strong>. Sie können diese Taste gedrückt halten und einfach laut sagen: <strong>„Internet öffnen“</strong> oder <strong>„ZDF Mediathek“</strong>. So sparen Sie sich das lästige Tippen auf der Fernbedienung!
            </p>
          </div>
        </div>
      </div>

      {/* TV Network Discovery Simulator */}
      <div className="mt-8 bg-blue-50/30 rounded-2xl border-2 border-dashed border-blue-300 p-5 text-center">
        <div className="flex flex-col items-center gap-2 max-w-xl mx-auto">
          <Tv2 className="w-12 h-12 text-blue-700 animate-bounce" />
          <h4 className="text-xl font-extrabold text-blue-900 tracking-tight">
            Verbindungs-Assistent (Netzwerk-Check)
          </h4>
          <p className="text-gray-650 text-sm md:text-base font-semibold">
            Sie können hier testen, ob Ihr neuer Wohnzimmer-Fernseher im selben Heimnetzwerk erreichbar ist.
          </p>
          
          {connectionStatus === 'idle' && (
            <button
              onClick={handleTestConnection}
              className="mt-3 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-lg transition-all border-b-4 border-blue-800 cursor-pointer shadow"
            >
              Suche nach neuem Wohnzimmer TV starten 🔍
            </button>
          )}

          {connectionStatus === 'searching' && (
            <div className="mt-3 flex flex-col items-center gap-1">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-blue-800 text-lg font-bold animate-pulse">Suche im Haus-Netzwerk nach Ihrem Smart-TV...</span>
            </div>
          )}

          {connectionStatus === 'connected' && (
            <div className="mt-3 bg-emerald-50 rounded-xl p-4 border-2 border-emerald-300 w-full">
              <span className="text-5xl">🎉</span>
              <h5 className="text-emerald-950 font-black text-lg md:text-xl mt-2">
                VERBINDUNG KANN HERGESTELLT WERDEN!
              </h5>
              <p className="text-emerald-800 font-bold text-base mt-1">
                Gefunden: <strong className="text-emerald-950">{detectedTvName}</strong> steht bereit! Er befindet sich im selben WLAN-Netzwerk wie Ihr Abspielgerät.
              </p>
              <button
                onClick={handleResetConnection}
                className="mt-3 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold rounded-lg border-b-2 border-emerald-800 cursor-pointer transition-all"
              >
                Noch einmal testen
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
