import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import Settings from '../../interfaces/settings';
import { HttpClient } from '@angular/common/http';
import Score from '../../interfaces/score';

const COMPETITION_OPTIONS = [
  { code: 'ALL', name: 'All Leagues' },
  { code: 'WC', name: 'World Cup' },
  { code: 'CL', name: 'UEFA Champions League' },
  { code: 'BL1', name: 'Bundesliga' },
  { code: 'DED', name: 'Eredivise' },
  { code: 'BSA', name: 'Brasileiro Série A' },
  { code: 'PD', name: 'La Liga' },
  { code: 'FL1', name: 'Ligue 1' },
  { code: 'ELC', name: 'EFL Championship' },
  { code: 'PPL', name: 'Primeira Liga' },
  { code: 'EC', name: 'European Championship' },
  { code: 'SA', name: 'Serie A' },
  { code: 'PL', name: 'Premier League' },
];

@Injectable({
  providedIn: 'root',
})
export class TriviaService {
  private settingsSource = new BehaviorSubject<Settings>(this.initializeSettings());
  settings = this.settingsSource.asObservable();

  private highscoresSource = new BehaviorSubject<Score[]>(this.initializeScores());
  highscores = this.highscoresSource.asObservable();

  private soundActiveSource = new BehaviorSubject<boolean>(this.initializeSound());
  soundActive = this.soundActiveSource.asObservable();

  private competitionOptionSource = new BehaviorSubject<CompetitionOption[]>(COMPETITION_OPTIONS);

  competitionOptions = this.competitionOptionSource.asObservable();

  constructor(private http: HttpClient) {}

  private initializeSettings(): Settings {
    let settings = localStorage.getItem('settings');
    return settings
      ? JSON.parse(settings)
      : {
          competition: {
            code: 'ALL',
            name: 'All Leagues',
          },

          sfx: 100,
          music: 50,
          name: '',
        };
  }

  private initializeScores(): Score[] {
    const scores = localStorage.getItem('highscores');
    return scores ? JSON.parse(scores) : [];
  }

  private initializeSound(): boolean {
    const sound = localStorage.getItem('soundActive');
    return sound ? JSON.parse(sound) : true;
  }

  updateSettings(settings: Settings) {
    localStorage.setItem('settings', JSON.stringify(settings));
    this.settingsSource.next(settings);
  }

  updateScores(score: Score) {
    let scores = localStorage.getItem('highscores');
    let scoreArray: Score[] = scores ? JSON.parse(scores) : [];
    if (scoreArray.length < 5) {
      scoreArray.push(score);
    } else if (scoreArray[4].points < score.points) {
      scoreArray[4] = score;
    }
    scoreArray.sort((a, b) => b.points - a.points);
    localStorage.setItem('highscores', JSON.stringify(scoreArray));
    this.highscoresSource.next(scoreArray);

    this.saveLastUsedName(score.name);
  }

  saveLastUsedName(name: string) {
    let currSettings = this.settingsSource.getValue();
    let newSettings = { ...currSettings, name: name };
    this.updateSettings(newSettings);
  }

  getLastUsedName(): string {
    let currSettings = this.settingsSource.getValue();
    return currSettings.name || '';
  }

  toggleSound() {
    this.soundActiveSource.next(!this.soundActiveSource.getValue());
    localStorage.setItem('soundActive', JSON.stringify(this.soundActiveSource.getValue()))
  }
}

export function getLeague() {
  let settings = localStorage.getItem('settings');
  if (settings) {
    const parsedSettings = JSON.parse(settings);
    console.log(parsedSettings.competition.code);
    return parsedSettings.competition.code;
  }
  return 'PL';
}

export function getName() {
  let settings = localStorage.getItem('settings');
  if (settings) {
    const parsedSettings = JSON.parse(settings);
    return parsedSettings.name;
  }
  return '';
}

export function updateScore(name: string, points: number) {
  const score: Score = { name, points };
  const service = new TriviaService(null as any);
  service.updateScores(score);
}

export function getLeagueNameFromId(): string {
  let settings = localStorage.getItem('settings');
  if (settings) {
    const parsedSettings = JSON.parse(settings);
    const competitionCode = parsedSettings.competition?.code || parsedSettings.competition;

    const competition = COMPETITION_OPTIONS.find((comp) => comp.code === competitionCode);
    return competition ? competition.name : 'UNKNOWN LEAGUE';
  }
  return 'Premier League';
}
