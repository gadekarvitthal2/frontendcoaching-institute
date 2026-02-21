import { Component } from '@angular/core';
import { DashboardHeaderComponent } from '../../layout/dashboard-header/dashboard-header.component';
import { SidebarComponent } from '../../layout/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-courses',
  imports: [CommonModule],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent {

  courses: any[] = [];

  ngOnInit(): void {
    this.loadDummyCourses();
  }

  loadDummyCourses() {
    this.courses = [
      {
        id: 1,
        name: 'C Programming',
        remaining: 0,
        progress: 100,
        device: 'Education PC',
        trainer: 'Vitthal Gadekar',
        type: 'Offline',
        status: 'Completed',
        date: '27 Dec 2024',
        fee: {
          total: 29591,
          paid: 29591,
          remaining: 0,
          discount: '50%'
        }
      },
      {
        id: 2,
        name: 'Python',
        remaining: 0,
        progress: 100,
        device: 'Education PC',
        trainer: 'Vitthal Gadekar',
        type: 'Offline',
        status: 'Completed',
        date: '27 Dec 2024',
        fee: {
          total: 29591,
          paid: 29591,
          remaining: 0,
          discount: '50%'
        }
      },
      {
        id: 3,
        name: 'CCNA',
        remaining: 5000,
        progress: 70,
        device: 'Education PC',
        trainer: 'Anisha Kharat',
        type: 'Offline',
        status: 'Ongoing',
        date: '27 Dec 2024',
        fee: {
          total: 35000,
          paid: 30000,
          remaining: 5000,
          discount: '20%'
        }
      },
      
    ];
  }

  getStatusClass(status: string) {
    if (status === 'Completed') return 'badge-success';
    if (status === 'Ongoing') return 'badge-warning';
    return 'badge-danger';
  }
}
