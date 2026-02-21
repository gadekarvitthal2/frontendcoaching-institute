import { Component } from '@angular/core';
import { DashboardHeaderComponent } from '../../layout/dashboard-header/dashboard-header.component';
import { SidebarComponent } from '../../layout/sidebar/sidebar.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-student-layout',
  imports: [DashboardHeaderComponent,SidebarComponent,RouterModule],
  templateUrl: './student-layout.component.html',
  styleUrl: './student-layout.component.css'
})
export class StudentLayoutComponent {
student = {
    name: 'Ajinkya Padmakar Thombre',
    mobile: '9823354120',
    email: 'padmakarthombare641@gmail.com',
    wallet: 0,

    courses: [
      {
        id: 1,
        title: 'C++ Programming',
        category: 'IT / Computer',
        image: 'https://picsum.photos/400/250?random=1',
      },
      {
        id: 2,
        title: 'Cyber Security',
        category: 'IT / Computer',
        image: 'https://picsum.photos/400/250?random=2',
      },
      {
        id: 3,
        title: 'CCNA Networking',
        category: 'IT / Computer',
        image: 'https://picsum.photos/400/250?random=3',
      },
      {
        id: 4,
        title: 'Python',
        category: 'IT / Computer',
        image: 'https://picsum.photos/400/250?random=4',
      },
    ]
  };
}
