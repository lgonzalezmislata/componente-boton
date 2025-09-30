import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/components/paginas/app.config';
import { App } from './app/components/paginas/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
