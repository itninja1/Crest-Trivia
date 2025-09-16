import { getLeague } from './trivia.service';

export function getLeagueNameFromId(id: string): string {
  switch (id) {
    case 'CL':
      return 'UEFA CHAMPIONS LEAGUE';
    case 'BL1':
      return 'BUNDESLIGA';
    case 'BSA':
      return 'CAMPEONATO BRASILEIRO SÉRIE A';
    case 'PD':
      return 'PRIMERA DIVISION';
    case 'FL1':
      return 'LIGUE 1';
    case 'ELC':
      return 'CHAMPIONSHIP';
    case 'PPL':
      return 'PRIMEIRA LIGA';
    case 'EC':
      return 'EUROPEAN CHAMPIONSHIP';
    case 'SA':
      return 'SERIE A';
    case 'PL':
      return 'PREMIER LEAGUE';
    case 'ALL':
      return 'ALL LEAGUES';
    default:
      return 'UNKNOWN LEAGUE';
  }
}

let cachedTeams: any[] = [];
let currentLeagueId: string = '';

export function getCachedTeams(): any[] {
  return cachedTeams;
}

export function setCachedTeams(teams: any[], leagueId: string): void {
  cachedTeams = teams;
  currentLeagueId = leagueId;
}

export function getCurrentLeagueId(): string {
  return currentLeagueId;
}

export async function initializeTeamsData(): Promise<void> {
  let leagueId = getLeague();
  if (currentLeagueId === leagueId && cachedTeams.length > 0) {
    return;
  }

  const teams = await getAllLeagueTeams(leagueId);
  setCachedTeams(teams, leagueId);
}

async function getAllLeagueTeams(id: string) {
  const baseUrl = '/api';

  try {
    if (id === 'ALL') {
      const competitionIds = ['PL', 'CL', 'SA', 'FL1', 'BSA']; //5 For now due to api limiting of 10 per minute
      const allTeams = [];

      for (const competitionId of competitionIds) {
        try {
          const teamsResponse = await fetch(`${baseUrl}/competitions/${competitionId}/teams`);
          if (!teamsResponse.ok) {
            console.warn(`Teams API error for ${competitionId}:`, teamsResponse.status);
            continue;
          }
          const teamsData = await teamsResponse.json();
          if (teamsData.teams) {
            allTeams.push(...teamsData.teams);
          }
        } catch (error) {
          console.warn(`Failed to fetch teams for competition ${competitionId}:`, error);
        }
      }

      return allTeams;
    } else {
      const response = await fetch(`${baseUrl}/competitions/${id}/teams`);

      if (!response.ok) {
        const text = await response.text();
        console.error(`Teams API error for ${id}:`, text);
        return [];
      }

      const data = await response.json();
      return data.teams || [];
    }
  } catch (error) {
    console.error('Error in getAllLeagueTeams:', error);
    return [];
  }
}
