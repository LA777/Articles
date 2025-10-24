import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations'; // Required for Material animations
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon'; // Optional, but often used with MatTree
import { BrowserModule } from '@angular/platform-browser'; // Required for some Material components

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers:
  [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(),
    MatTreeModule,
    MatIconModule,
    BrowserModule
  ]
};
