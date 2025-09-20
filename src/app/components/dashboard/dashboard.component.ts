import { Component } from '@angular/core';
import { NavbarComponent } from '../share/navbar/navbar.component';
import { RouterLink } from '@angular/router';
import { StudiesComponent } from '../studies/studies.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NavbarComponent, RouterLink, StudiesComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {}
