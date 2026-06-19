export interface TodayMatch {
  id: string;
  time: string; // e.g. "15:00"
  homeTeam: string;
  homeFlag: string;
  awayTeam: string;
  awayFlag: string;
  competition: string; // e.g. "Europameisterschaft 2026" or "Weltmeisterschaft 2026"
  streamName: string; // e.g. "ARD Mediathek"
  streamUrl: string;
  tvStation: 'ARD' | 'ZDF' | 'RTL' | 'Magenta Sport' | 'Eurosport';
  isLive: boolean;
  score?: {
    home: number;
    away: number;
  };
  liveMinute?: string;
  customTip?: string; // friendly tip on how to watch
  startsSoon?: boolean; // If true, shows a major warning/reminder soon before kickoff
  startsSoonMinutes?: number; // e.g. 12
}

export interface HighlightMatch {
  id: string;
  date: string; // e.g. "Gestern, 18. Juni 2026"
  homeTeam: string;
  homeFlag: string;
  awayTeam: string;
  awayFlag: string;
  competition: string;
  score: {
    home: number;
    away: number;
  };
  scorers: string[]; // e.g. ["12' Müller", "45' Havertz"]
  summary: string; // Brief, simple summary in German
  youtubeId?: string; // Embed code or custom fallback
  timeline: {
    minute: string;
    type: 'goal' | 'card-yellow' | 'card-red' | 'sub' | 'info';
    team: 'home' | 'away' | 'none';
    title: string;
    description: string;
  }[];
}
