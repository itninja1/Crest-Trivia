import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { TriviaService } from './services/trivia.service';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { SoundService } from './services/sound.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    TriviaService,
    SoundService,
    provideHttpClient(withFetch())
  ],
};
