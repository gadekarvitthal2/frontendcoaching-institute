import { Component, Input } from '@angular/core';
import { Student } from '../../Enums/student.model';
import { LayoutRoutingModule } from "../layout-routing.module";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard-header',
  imports: [LayoutRoutingModule,RouterModule],  
  templateUrl: './dashboard-header.component.html',
  styleUrl: './dashboard-header.component.css'
})
export class DashboardHeaderComponent {

  @Input() student!: Student;
}