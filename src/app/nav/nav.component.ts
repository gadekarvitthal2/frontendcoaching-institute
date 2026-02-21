import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [RouterModule,CommonModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  instituteName = 'Education Trainings';

navItems = [
  { label: 'Home', link: '/' },
  { label: 'Courses', link: '/courses' },
  { label: 'Programs', link: '/programs' },
  { label: 'Placements', link: '/placements' },
  { label: 'Why Us', link: '/why-us' },
  { label: 'Free Resources', link: '/resources' },
  { label: 'Contact', link: '/contact' },
  // { label: 'Login', link: '/login' }
];
}
