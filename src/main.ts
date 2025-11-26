import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// CORRECCIÓN: Usamos 'App' aquí también
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
