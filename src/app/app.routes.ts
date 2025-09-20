import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProfileComponent } from './components/profile/profile.component';
import { DiagnosisComponent } from './components/diagnosis/diagnosis.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'profile',
    component: ProfileComponent,
  },
  {
    path: 'diagnosis',
    component: DiagnosisComponent,
  },
  {
    path: '',
    component: LoginComponent,
  },
  { path: '**', component: LoginComponent },
];
