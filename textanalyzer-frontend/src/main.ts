import 'zone.js';
import 'zone.js/plugins/zone-patch-fetch';
// Ensure JIT compiler is available in dev for partially-compiled libs
import '@angular/compiler';
// Load Bootstrap CSS first, then our overrides
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/styles.scss';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
// Ensure host element exists when not present in index.html
(() => {
  const host =
    document.querySelector('app-root') ??
    document.body.appendChild(document.createElement('app-root'));
  (host as HTMLElement).textContent = '';
})();

bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
