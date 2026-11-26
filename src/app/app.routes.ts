import { Routes } from '@angular/router';
import { Index } from './pages/index/index';
import { Catalogue } from './pages/catalogue/catalogue';
import { Register } from './pages/register/register';
import { Schedule } from './pages/schedule/schedule';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Index },
  { path: 'catalogue', component: Catalogue },
  { path: 'register', component: Register },
  { path: 'schedule', component: Schedule }
];
