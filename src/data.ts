import { TodayMatch, HighlightMatch } from './types';

export const TODAY_MATCHES: TodayMatch[] = [
  {
    id: 't-1',
    time: '15:00',
    homeTeam: 'Frankreich',
    homeFlag: '🇫🇷',
    awayTeam: 'Senegal',
    awayFlag: '🇸🇳',
    competition: 'Fußball-Weltmeisterschaft • Gruppe E',
    streamName: 'ARD Mediathek (Sportschau)',
    streamUrl: 'https://www.ardmediathek.de/sport',
    tvStation: 'ARD',
    isLive: false,
    customTip: 'Klicken Sie auf den blauen Knopf, um die ARD Mediathek direkt zu öffnen. Das Spiel ist kostenlos empfangbar.'
  },
  {
    id: 't-2',
    time: '18:00',
    homeTeam: 'Deutschland',
    homeFlag: '🇩🇪',
    awayTeam: 'Japan',
    awayFlag: '🇯🇵',
    competition: 'Fußball-Weltmeisterschaft • Gruppe E',
    streamName: 'ZDF Mediathek (Sportstudio)',
    streamUrl: 'https://www.zdf.de/sport',
    tvStation: 'ZDF',
    isLive: true,
    score: {
      home: 2,
      away: 1
    },
    liveMinute: '48. Min',
    customTip: 'Dieses Spiel läuft gerade im Fernsehen auf dem ZDF und online im Livestream. Klicken Sie auf den Knopf, um direkt mitzuschauen!'
  },
  {
    id: 't-3',
    time: '21:00',
    homeTeam: 'Argentinien',
    homeFlag: '🇦🇷',
    awayTeam: 'Niederlande',
    awayFlag: '🇳🇱',
    competition: 'Fußball-Weltmeisterschaft • Gruppe F',
    streamName: 'Magenta Sport / RTL+ Stream',
    streamUrl: 'https://www.rtl.de/sport',
    tvStation: 'RTL',
    isLive: false,
    startsSoon: true,
    startsSoonMinutes: 12,
    customTip: 'Dieses Top-Spiel wird heute Abend um 21:00 Uhr angepfiffen. Sie können es über RTL+ oder Magenta Sport verfolgen.'
  }
];

export const HIGHLIGHT_MATCHES: HighlightMatch[] = [
  {
    id: 'h-1',
    date: 'Gestern, 18. Juni 2026',
    homeTeam: 'Spanien',
    homeFlag: '🇪🇸',
    awayTeam: 'Kamerun',
    awayFlag: '🇨🇲',
    competition: 'Fußball-Weltmeisterschaft • Vorrunde',
    score: { home: 3, away: 1 },
    scorers: ["19' Alvaro Morata", "54' Nico Williams", "75' Bryan Zaragoza", "89' Vincent Aboubakar (Elfmeter)"],
    summary: 'Spanien dominierte das Spiel über weite Strecken mit ihrem schnellen Passspiel. Kamerun kämpfte tapfer und belohnte sich kurz vor dem Ende mit einem verwandelten Foulelfmeter durch Altmeister Aboubakar. Insgesamt ein hochverdienter Sieg für starke Spanier, die damit das Ticket für das Achtelfinale gelöst haben.',
    youtubeId: '3KsmP2A4-Fw', // generic soccer search fallback or embedding
    timeline: [
      {
        minute: '19\'',
        type: 'goal',
        team: 'home',
        title: 'TOOOOR für Spanien! (1:0)',
        description: 'Alvaro Morata steigt nach einer perfekten Flanke von links am höchsten und köpft den Ball unhaltbar in die rechte Ecke.'
      },
      {
        minute: '34\'',
        type: 'card-yellow',
        team: 'away',
        title: 'Gelbe Karte für Kamerun',
        description: 'Collins Fai grätscht ungestüm im Mittelfeld in Pedri hinein. Der Schiedsrichter zeigt sofort die Gelbe Karte.'
      },
      {
        minute: '54\'',
        type: 'goal',
        team: 'home',
        title: 'TOOOOR für Spanien! (2:0)',
        description: 'Ein sensationelles Solo von Nico Williams! Er lässt zwei Verteidiger auf der linken Seite stehen und schlenzt den Ball ins lange Eck.'
      },
      {
        minute: '75\'',
        type: 'goal',
        team: 'home',
        title: 'TOOOOR für Spanien! (3:0)',
        description: 'Der eingewechselte Bryan Zaragoza nimmt einen Fehlpass der kamerunischen Abwehr dankend an und schiebt eiskalt flach ein.'
      },
      {
        minute: '88\'',
        type: 'card-yellow',
        team: 'home',
        title: 'Gelbe Karte & Elfmeter für Kamerun',
        description: 'Spanien-Torwart Unai Simón bringt Toko Ekambi im Strafraum zu Fall. Das gibt Elfmeter!'
      },
      {
        minute: '89\'',
        type: 'goal',
        team: 'away',
        title: 'ELFMETER-TOR für Kamerun! (3:1)',
        description: 'Vincent Aboubakar tritt an und verwandelt ganz sicher flach in die linke Ecke. Ehrentreffer für Kamerun.'
      }
    ]
  },
  {
    id: 'h-2',
    date: 'Mittwoch, 17. Juni 2026',
    homeTeam: 'Italien',
    homeFlag: '🇮🇹',
    awayTeam: 'Kanada',
    awayFlag: '🇨🇦',
    competition: 'Fußball-Weltmeisterschaft • Vorrunde',
    score: { home: 1, away: 0 },
    scorers: ["61' Nicolo Barella"],
    summary: 'In einer äußerst umkämpften Partie setzten sich die Italiener mit ihrer unschlagbaren Abruftaktik durch. Kanada hielt das Tempo hervorragend hoch und kam zu mehreren Großchancen, scheiterte aber am Weltklasse-Torhüter Donnarumma. Nicolo Barella erzielte in der 61. Minute nach Zuspiel von Chiesa das goldene Tor des Tages mit einem sehenswerten Distanzschuss.',
    youtubeId: '6X34iM_VnL4',
    timeline: [
      {
        minute: '28\'',
        type: 'info',
        team: 'none',
        title: 'Glanzparade Donnarumma',
        description: 'Kanadas Star Alphonso Davies zieht aus 20 Metern wuchtig ab. Donnarumma lenkt den Ball mit den Fingerspitzen gerade so über die Latte.'
      },
      {
        minute: '61\'',
        type: 'goal',
        team: 'home',
        title: 'TOOOOR für Italien! (1:0)',
        description: 'Nicolo Barella bekommt den Ball an der Strafraumgrenze und fackelt nicht lange. Sein strammer Schuss schlägt links unten im Tor ein!'
      },
      {
        minute: '78\'',
        type: 'sub',
        team: 'away',
        title: 'Wechsel bei Kanada',
        description: 'Frischer Wind für die Schlussoffensive: Buchanan kommt für Laryea ins Spiel.'
      },
      {
        minute: '92\'',
        type: 'card-yellow',
        team: 'home',
        title: 'Gelb wegen Zeitspiel',
        description: 'Verteidiger Bastoni lässt sich beim Einwurf sehr viel Zeit, um Sekunden zu schinden. Der Schiedsrichter verwarnt ihn.'
      }
    ]
  },
  {
    id: 'h-3',
    date: 'Dienstag, 16. Juni 2026',
    homeTeam: 'Brasilien',
    homeFlag: '🇧🇷',
    awayTeam: 'Marokko',
    awayFlag: '🇲🇦',
    competition: 'Fußball-Weltmeisterschaft • Vorrunde',
    score: { home: 2, away: 2 },
    scorers: ["8' Vinicius Jr.", "84' Rodrygo", "41' Hakim Ziyech", "68' Youssef En-Nesyri"],
    summary: 'Das bisher packendste Spiel des Turniers! Marokko zeigte großen Mut und schaffte es, die brasilianische Star-Offensive mit einer exzellenten Mannschaftsleistung zu fordern. Nachdem Vinicius Jr. Brasilien früh in Führung brachte, drehten Ziyech und En-Nesyri die Partie unter tosendem Applaus der marokkanischen Fans. Erst in den Schlussminuten rettete Rodrygo Brasilien das verdiente Unentschieden.',
    youtubeId: 'eK9X77k-0_0',
    timeline: [
      {
        minute: '08\'',
        type: 'goal',
        team: 'home',
        title: 'TOOOOR für Brasilien! (1:0)',
        description: 'Vinicius Jr. wird herrlich steil geschickt, überläuft seinen Bewacher und schiebt den Ball lässig am marokkanischen Torwart vorbei.'
      },
      {
        minute: '41\'',
        type: 'goal',
        team: 'away',
        title: 'TOOOOR für Marokko! (1:1)',
        description: 'Freistoßspezialist Hakim Ziyech zirkelt einen Freistoß aus 25 Metern halbrechter Position direkt über die Mauer hinweg perfekt ins Kreuzeck!'
      },
      {
        minute: '68\'',
        type: 'goal',
        team: 'away',
        title: 'TOOOOR für Marokko! (1:2)',
        description: 'Unglaublich, Marokko führt! Nach einer Ecke schraubt sich En-Nesyri am höchsten und köpft wuchtig ein. Die Sensation liegt in der Luft!'
      },
      {
        minute: '84\'',
        type: 'goal',
        team: 'home',
        title: 'TOOOOR für Brasilien! (2:2)',
        description: 'Rodrygo verhindert das Debakel! Eine Vorlage von Paqueta verwertet er direkt aus 11 Metern zum vielumjubelten Ausgleich.'
      }
    ]
  },
  {
    id: 'h-4',
    date: 'Montag, 15. Juni 2026',
    homeTeam: 'England',
    homeFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    awayTeam: 'Uruguay',
    awayFlag: '🇺🇾',
    competition: 'Fußball-Weltmeisterschaft • Vorrunde',
    score: { home: 0, away: 0 },
    scorers: [],
    summary: 'Ein sehr taktisch geprägtes Spiel, bei dem beide Abwehrreihen absolut fehlerfrei blieben. England kontrollierte den Ballbesitz, wurde gegen das bissige, extrem kompakte Uruguay aber selten richtig gefährlich. Ein Spiel, das vor allem Fans von taktischer Finesse und defensiver Stabilität begeistert hat.',
    youtubeId: 'X7KcsS0JubY',
    timeline: [
      {
        minute: '31\'',
        type: 'card-yellow',
        team: 'away',
        title: 'Gelbe Karte für Giménez',
        description: 'Harter Zweikampf gegen Harry Kane. Der uruguayische Abwehrchef kassiert eine frühe Gelbe Karte.'
      },
      {
        minute: '72\'',
        type: 'info',
        team: 'none',
        title: 'Pfostenschuss Bellingham',
        description: 'Englands Star Jude Bellingham zieht aus dem Halbfeld ab. Der Ball klatscht an den linken Pfosten - Riesenpech für die Three Lions!'
      }
    ]
  }
];

export const BARRIEREFREIHEITS_HILFE = [
  {
    title: 'Wie vergrößere ich die Schrift?',
    text: 'Drücken Sie ganz oben auf der Seite auf „Groß“ oder „Sehr groß“. Die Schrift im gesamten Programm wird dadurch viel lesbarer für Sie.'
  },
  {
    title: 'Wie starte ich einen Livestream?',
    text: 'Klicken Sie bei dem gewünschten Spiel von heute einfach auf den großen blauen Knopf. Es öffnet sich automatisch eine neue Internetseite mit dem offiziellen Video des Senders (z. B. ARD oder ZDF). Das Spiel läuft dort kostenlos.'
  },
  {
    title: 'Was kostet das Benutzen dieser Seite?',
    text: 'Das Portal ist vollkommen kostenlos und werbefrei für Sie gestaltet. Sie können ganz beruhigt alles anklicken.'
  },
  {
    title: 'Wie schaue ich Highlights von alten Spielen?',
    text: 'Tippen Sie oben auf „Spiel-Highlights (Archiv)“. Klicken Sie dann bei einem beendeten Spiel auf den blauen Knopf „Spielrückblick ansehen“. Es öffnet sich eine große, detaillierte Übersicht mit allen Toren, Aufstellungen und einer zeitlichen Übersicht, wer wann getroffen hat.'
  }
];
