export interface Player {
  id: string;
  name: string;
  age: number;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicketkeeper';
  battingStyle: string;
  bowlingStyle: string;
  teamId?: string;
  matchesPlayed: number;
  runs: number;
  wickets: number;
  battingAverage: number;
  strikeRate: number;
  economyRate: number;
  image?: string;
}

export interface Team {
  id: string;
  name: string;
  captain: string;
  coach: string;
  founded: string;
  logo?: string;
  playerIds: string[];
}

export interface Match {
  id: string;
  team1: string;
  team2: string;
  date: string;
  venue: string;
  status: 'Upcoming' | 'Completed' | 'Live';
  result?: string;
}
