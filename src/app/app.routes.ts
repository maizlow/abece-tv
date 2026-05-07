import { Routes } from '@angular/router';

import { AlarmsComponent } from './alarms/alarms.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ErrorComponent } from './error/error.component';

export const routes: Routes = [
  { path: '', redirectTo: '/error', pathMatch: 'full' },
  { path: 'alarms', component: AlarmsComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'error', component: ErrorComponent },
  { path: '**', redirectTo: '/error' }
];