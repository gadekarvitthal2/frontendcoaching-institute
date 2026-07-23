import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-placements',
  imports: [CommonModule],
  templateUrl: './placements.component.html',
  styleUrl: './placements.component.css'
})
export class PlacementsComponent {

  stats = [
    {
      icon: 'fas fa-user-graduate',
      count: '5000+',
      title: 'Students Trained'
    },
    {
      icon: 'fas fa-briefcase',
      count: '3200+',
      title: 'Students Placed'
    },
    {
      icon: 'fas fa-building',
      count: '250+',
      title: 'Hiring Companies'
    },
    {
      icon: 'fas fa-chart-line',
      count: '95%',
      title: 'Placement Success'
    },
    {
      icon: 'fas fa-award',
      count: '12 LPA',
      title: 'Highest Package'
    },
    {
      icon: 'fas fa-money-check-alt',
      count: '3.5 LPA',
      title: 'Average Package'
    }
  ];

  // =====================================================
  // Placement Process
  // =====================================================

  placementProcess = [
    {
      icon: 'fas fa-user-plus',
      title: 'Registration',
      description: 'Enroll in your desired career-oriented course.'
    },
    {
      icon: 'fas fa-chalkboard-teacher',
      title: 'Professional Training',
      description: 'Learn from experienced industry experts.'
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'Projects',
      description: 'Work on real-time live industry projects.'
    },
    {
      icon: 'fas fa-file-alt',
      title: 'Resume Building',
      description: 'Prepare ATS-friendly professional resumes.'
    },
    {
      icon: 'fas fa-users',
      title: 'Mock Interviews',
      description: 'Practice technical and HR interviews.'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Placement Drive',
      description: 'Attend interviews with our hiring partners.'
    }
  ];

  // =====================================================
  // Recently Placed Students
  // =====================================================

  placedStudents = [

    {
      image: 'assets/images/students/student1.jpg',
      name: 'Rahul Patil',
      course: 'Full Stack Development',
      company: 'TCS',
      package: '₹6.2 LPA',
      year: '2026'
    },

    {
      image: 'assets/images/students/student2.jpg',
      name: 'Sneha Kulkarni',
      course: 'CATIA',
      company: 'Tata Technologies',
      package: '₹5.4 LPA',
      year: '2026'
    },

    {
      image: 'assets/images/students/student3.jpg',
      name: 'Amit Jadhav',
      course: 'PLC & SCADA',
      company: 'Siemens',
      package: '₹5.8 LPA',
      year: '2026'
    },

    {
      image: 'assets/images/students/student4.jpg',
      name: 'Priya Deshmukh',
      course: 'Data Science',
      company: 'Infosys',
      package: '₹7.5 LPA',
      year: '2026'
    },

    {
      image: 'assets/images/students/student5.jpg',
      name: 'Akash Shinde',
      course: 'AutoCAD Civil',
      company: 'L&T',
      package: '₹4.8 LPA',
      year: '2026'
    },

    {
      image: 'assets/images/students/student6.jpg',
      name: 'Pooja More',
      course: 'Python',
      company: 'Capgemini',
      package: '₹6.0 LPA',
      year: '2026'
    }

  ];

  // =====================================================
  // Hiring Partners
  // =====================================================

  companies = [

    {
      name: 'TCS',
      logo: 'assets/images/companies/tcs.png'
    },

    {
      name: 'Infosys',
      logo: 'assets/images/companies/infosys.png'
    },

    {
      name: 'Capgemini',
      logo: 'assets/images/companies/capgemini.png'
    },

    {
      name: 'Accenture',
      logo: 'assets/images/companies/accenture.png'
    },

    {
      name: 'Wipro',
      logo: 'assets/images/companies/wipro.png'
    },

    {
      name: 'Tech Mahindra',
      logo: 'assets/images/companies/techmahindra.png'
    },

    {
      name: 'Tata Technologies',
      logo: 'assets/images/companies/tatatechnologies.png'
    },

    {
      name: 'Siemens',
      logo: 'assets/images/companies/siemens.png'
    },

    {
      name: 'Bosch',
      logo: 'assets/images/companies/bosch.png'
    },

    {
      name: 'Bajaj Auto',
      logo: 'assets/images/companies/bajaj.png'
    },

    {
      name: 'Mahindra',
      logo: 'assets/images/companies/mahindra.png'
    },

    {
      name: 'Persistent',
      logo: 'assets/images/companies/persistent.png'
    }

  ];

}
