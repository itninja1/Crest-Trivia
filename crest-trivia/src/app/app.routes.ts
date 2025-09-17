import { Routes } from '@angular/router';
import { PlaySetTime } from './play-set-time/play-set-time';
import { PlayStart } from './play-start/play-start';
import { PlayEnd } from './play-end/play-end';
import { Home } from './home/home';
import { Leaderboard } from './leaderboard/leaderboard';
import { SettingsPage } from './settings/settings';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'scores', component: Leaderboard},
  { path: 'settings', component: SettingsPage},
  { path: 'play-set-time', component: PlaySetTime },
  { path: 'play-start', component: PlayStart },
  { path: 'play-end', component: PlayEnd },
];
