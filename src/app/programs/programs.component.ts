import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LayoutRoutingModule } from "../layout/layout-routing.module";

@Component({
  selector: 'app-programs',
  imports: [FormsModule, CommonModule, LayoutRoutingModule],
  templateUrl: './programs.component.html',
  styleUrl: './programs.component.css'
})
export class ProgramsComponent {
  courses = [
    // ================= MECHANICAL =================
    {
      category: 'Mechanical',
      name: 'AutoCAD Mechanical',
      duration: '1 Month',
      level: 'Beginner',
      price: 4999,
    },
    {
      category: 'Mechanical',
      name: 'SolidWorks',
      duration: '1.5 Months',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'Mechanical',
      name: 'CATIA',
      duration: '2 Months',
      level: 'Advanced',
      price: 8999,
    },
    {
      category: 'Mechanical',
      name: 'Creo Parametric',
      duration: '2 Months',
      level: 'Advanced',
      price: 8999,
    },
    {
      category: 'Mechanical',
      name: 'NX CAD',
      duration: '2 Months',
      level: 'Advanced',
      price: 9999,
    },
    {
      category: 'Mechanical',
      name: 'NX CAM',
      duration: '2 Months',
      level: 'Advanced',
      price: 10999,
    },
    {
      category: 'Mechanical',
      name: 'Fusion 360',
      duration: '1 Month',
      level: 'Intermediate',
      price: 5999,
    },
    {
      category: 'Mechanical',
      name: 'Hypermesh',
      duration: '2 Months',
      level: 'Advanced',
      price: 11999,
    },
    {
      category: 'Mechanical',
      name: 'Mastercam',
      duration: '2 Months',
      level: 'Advanced',
      price: 10999,
    },
    {
      category: 'Mechanical',
      name: 'GD & T',
      duration: '15 Days',
      level: 'Intermediate',
      price: 3999,
    },
    {
      category: 'Mechanical',
      name: 'ANSYS Workbench',
      duration: '2 Months',
      level: 'Advanced',
      price: 12999,
    },
    {
      category: 'Mechanical',
      name: 'ANSYS Fluent',
      duration: '2 Months',
      level: 'Advanced',
      price: 12999,
    },
    {
      category: 'Mechanical',
      name: 'AI Driven 3D CAD Modeling',
      duration: '1 Month',
      level: 'Advanced',
      price: 14999,
    },
    {
      category: 'Mechanical',
      name: 'Automotive Embedded Systems',
      duration: '2 Months',
      level: 'Advanced',
      price: 15999,
    },
    {
      category: 'Mechanical',
      name: 'Additive Manufacturing',
      duration: '1 Month',
      level: 'Intermediate',
      price: 7999,
    },
    {
      category: 'Mechanical',
      name: 'EV Technology Overview',
      duration: '15 Days',
      level: 'Beginner',
      price: 2999,
    },

    // ================= CIVIL =================
    {
      category: 'Civil',
      name: 'AutoCAD Civil',
      duration: '1 Month',
      level: 'Beginner',
      price: 4999,
    },
    {
      category: 'Civil',
      name: 'AutoCAD Civil 3D',
      duration: '1.5 Months',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'Civil',
      name: 'Revit Architecture',
      duration: '1.5 Months',
      level: 'Intermediate',
      price: 7999,
    },
    {
      category: 'Civil',
      name: 'Revit Structure',
      duration: '1.5 Months',
      level: 'Intermediate',
      price: 7999,
    },
    {
      category: 'Civil',
      name: 'Revit MEP',
      duration: '1.5 Months',
      level: 'Intermediate',
      price: 8999,
    },
    {
      category: 'Civil',
      name: 'BIM Concepts',
      duration: '15 Days',
      level: 'Beginner',
      price: 3999,
    },
    {
      category: 'Civil',
      name: 'BIM 360',
      duration: '1 Month',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'Civil',
      name: 'Navisworks (5D BIM)',
      duration: '1 Month',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'Civil',
      name: 'ETABS',
      duration: '2 Months',
      level: 'Advanced',
      price: 9999,
    },
    {
      category: 'Civil',
      name: 'STAAD Pro + RCDC',
      duration: '2 Months',
      level: 'Advanced',
      price: 10999,
    },
    {
      category: 'Civil',
      name: 'Ansys Civil',
      duration: '2 Months',
      level: 'Advanced',
      price: 11999,
    },
    {
      category: 'Civil',
      name: 'MX Road',
      duration: '1 Month',
      level: 'Intermediate',
      price: 7999,
    },
    {
      category: 'Civil',
      name: 'Quantity Take Off',
      duration: '15 Days',
      level: 'Beginner',
      price: 2999,
    },
    {
      category: 'Civil',
      name: 'Estimation & Costing (Excel)',
      duration: '1 Month',
      level: 'Intermediate',
      price: 5999,
    },
    {
      category: 'Civil',
      name: 'MSP with PPM',
      duration: '1 Month',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'Civil',
      name: 'Primavera',
      duration: '1 Month',
      level: 'Intermediate',
      price: 7999,
    },
    {
      category: 'Civil',
      name: 'SketchUp',
      duration: '1 Month',
      level: 'Beginner',
      price: 4999,
    },
    {
      category: 'Civil',
      name: '3Ds Max',
      duration: '2 Months',
      level: 'Intermediate',
      price: 8999,
    },
    {
      category: 'Civil',
      name: 'Lumion',
      duration: '15 Days',
      level: 'Intermediate',
      price: 3999,
    },
    {
      category: 'Civil',
      name: 'V-Ray',
      duration: '15 Days',
      level: 'Intermediate',
      price: 3999,
    },

    // ================= ELECTRICAL =================
    {
      category: 'Electrical',
      name: 'AutoCAD Electrical',
      duration: '1 Month',
      level: 'Beginner',
      price: 5999,
    },
    {
      category: 'Electrical',
      name: 'ETAP',
      duration: '1.5 Months',
      level: 'Intermediate',
      price: 8999,
    },
    {
      category: 'Electrical',
      name: 'EPLAN',
      duration: '1.5 Months',
      level: 'Intermediate',
      price: 8999,
    },
    {
      category: 'Electrical',
      name: 'PLC & SCADA',
      duration: '2 Months',
      level: 'Advanced',
      price: 11999,
    },
    {
      category: 'Electrical',
      name: 'MATLAB Electrical',
      duration: '1 Month',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'Electrical',
      name: 'MATLAB Electronics',
      duration: '1 Month',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'Electrical',
      name: 'PCB Designing',
      duration: '1 Month',
      level: 'Intermediate',
      price: 7999,
    },
    {
      category: 'Electrical',
      name: 'Microcontroller',
      duration: '1 Month',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'Electrical',
      name: 'IoT',
      duration: '1 Month',
      level: 'Intermediate',
      price: 8999,
    },

    // ================= IT =================
    {
      category: 'IT',
      name: 'C Programming',
      duration: '1 Month',
      level: 'Beginner',
      price: 3999,
    },
    {
      category: 'IT',
      name: 'C++ Programming',
      duration: '1 Month',
      level: 'Beginner',
      price: 3999,
    },
    {
      category: 'IT',
      name: 'Core Java',
      duration: '2 Months',
      level: 'Intermediate',
      price: 7999,
    },
    {
      category: 'IT',
      name: 'Advance Java',
      duration: '2 Months',
      level: 'Advanced',
      price: 9999,
    },
    {
      category: 'IT',
      name: 'Python',
      duration: '2 Months',
      level: 'Beginner',
      price: 7999,
    },
    {
      category: 'IT',
      name: 'ASP.NET with C#',
      duration: '2 Months',
      level: 'Advanced',
      price: 10999,
    },
    {
      category: 'IT',
      name: 'Full Stack Development',
      duration: '4 Months',
      level: 'Advanced',
      price: 19999,
    },
    {
      category: 'IT',
      name: 'Web Designing',
      duration: '1.5 Months',
      level: 'Beginner',
      price: 5999,
    },
    {
      category: 'IT',
      name: 'Data Science',
      duration: '4 Months',
      level: 'Advanced',
      price: 24999,
    },
    {
      category: 'IT',
      name: 'Machine Learning',
      duration: '3 Months',
      level: 'Advanced',
      price: 19999,
    },
    {
      category: 'IT',
      name: 'Artificial Intelligence',
      duration: '3 Months',
      level: 'Advanced',
      price: 21999,
    },
    {
      category: 'IT',
      name: 'SQL',
      duration: '1 Month',
      level: 'Beginner',
      price: 4999,
    },
    {
      category: 'IT',
      name: 'Power BI',
      duration: '1 Month',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'IT',
      name: 'Linux Server Administration',
      duration: '2 Months',
      level: 'Advanced',
      price: 9999,
    },
    {
      category: 'IT',
      name: 'CCNA',
      duration: '2 Months',
      level: 'Intermediate',
      price: 8999,
    },
    {
      category: 'IT',
      name: 'Cloud Computing',
      duration: '2 Months',
      level: 'Advanced',
      price: 12999,
    },
    {
      category: 'IT',
      name: 'Blockchain',
      duration: '2 Months',
      level: 'Advanced',
      price: 14999,
    },
    {
      category: 'IT',
      name: 'Ethical Hacking',
      duration: '2 Months',
      level: 'Advanced',
      price: 12999,
    },
    {
      category: 'IT',
      name: 'Software Testing',
      duration: '1.5 Months',
      level: 'Intermediate',
      price: 6999,
    },
    {
      category: 'IT',
      name: 'Tally ERP',
      duration: '1 Month',
      level: 'Beginner',
      price: 4999,
    },

    // ================= SPECIAL PROGRAMS =================
    {
      category: 'Special Programs',
      name: 'Diploma in Mechanical CAD & Design',
      duration: '6 Months',
      level: 'Advanced',
      price: 39999,
    },
    {
      category: 'Special Programs',
      name: 'Master Diploma in Civil Software',
      duration: '6 Months',
      level: 'Advanced',
      price: 44999,
    },
    {
      category: 'Special Programs',
      name: 'PG Diploma in Electrical Automation',
      duration: '6 Months',
      level: 'Advanced',
      price: 42999,
    },
    {
      category: 'Special Programs',
      name: 'Core Programming Foundations',
      duration: '3 Months',
      level: 'Intermediate',
      price: 19999,
    },
    {
      category: 'Special Programs',
      name: 'Java & Python Program',
      duration: '4 Months',
      level: 'Advanced',
      price: 24999,
    },
    {
      category: 'Special Programs',
      name: 'Product Design & Engineering Program',
      duration: '6 Months',
      level: 'Advanced',
      price: 49999,
    },
  ];

  stats = {
    students: 1000,
    courses: 50,
    trainers: 25,
    placement: 100
  };

  categories = [
    {
      icon: '💻',
      title: 'IT & Software',
      description: 'Programming, Full Stack, AI, Data Science'
    },
    {
      icon: '⚙',
      title: 'Mechanical',
      description: 'CAD, CAM, CAE & Product Design'
    },
    {
      icon: '🏗',
      title: 'Civil',
      description: 'Structural & BIM Software'
    },
    {
      icon: '⚡',
      title: 'Electrical',
      description: 'Automation, PLC, SCADA'
    },
    {
      icon: '🤖',
      title: 'Artificial Intelligence',
      description: 'Machine Learning & Deep Learning'
    },
    {
      icon: '🎓',
      title: 'Professional Diploma',
      description: 'Industry Ready Diploma Programs'
    }
  ];

  journey = [
    {
      title: 'Enroll',
      icon: 'fa-solid fa-user-plus',
      description: 'Complete your registration'
    },
    {
      title: 'Learning',
      icon: 'fa-solid fa-book-open',
      description: 'Interactive classroom sessions'
    },
    {
      title: 'Practical',
      icon: 'fa-solid fa-laptop-code',
      description: 'Hands-on practical training'
    },
    {
      title: 'Projects',
      icon: 'fa-solid fa-folder-open',
      description: 'Real-time industry projects'
    },
    {
      title: 'Certification',
      icon: 'fa-solid fa-award',
      description: 'Industry recognized certificate'
    },
    {
      title: 'Placement Support',
      icon: 'fa-solid fa-briefcase',
      description: 'Resume, interviews & job support'
    }
  ];



  placement = [
    'Training',
    'Project',
    'Resume',
    'Mock Interview',
    'Technical Interview',
    'HR Interview',
    'Job Placement'
  ];

}
