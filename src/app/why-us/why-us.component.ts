import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-why-us',
  imports: [CommonModule],
  templateUrl: './why-us.component.html',
  styleUrl: './why-us.component.css'
})
export class WhyUsComponent {
  features = [
    'Industry Expert Trainers',
    '100% Practical Sessions',
    'Live Projects',
    'Placement Assistance',
    'Interview Preparation',
    'Resume Building',
    'Flexible Batches',
    'Certification',
    'Internship Opportunities',
    'Lifetime Learning Support',
    'Small Batch Size',
    'Modern Computer Labs'
  ];
}
