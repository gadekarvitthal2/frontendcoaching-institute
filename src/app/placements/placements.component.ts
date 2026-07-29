import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-placements',
  imports: [CommonModule],
  templateUrl: './placements.component.html',
  styleUrl: './placements.component.css'
})
export class PlacementsComponent {

  scrollToPlacedStudents(): void {
    const element = document.getElementById('placedStudents1');

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  stats = [
    {
      icon: 'fas fa-user-graduate',
      count: '100+',
      title: 'Students Trained'
    },
    {
      icon: 'fas fa-briefcase',
      count: '200+',
      title: 'Students Placed'
    },
    {
      icon: 'fas fa-building',
      count: '150+',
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
      image: '/student-image1.webp',
      name: 'Rahul Patil',
      course: 'Full Stack Development',
      company: 'TCS',
      package: '₹6.2 LPA',
      year: '2026'
    },

    {
      image: '/student-image2.webp',
      name: 'Sneha Kulkarni',
      course: 'CATIA',
      company: 'Tata Technologies',
      package: '₹5.4 LPA',
      year: '2026'
    },

    {
      image: '/student-image3.jpg',
      name: 'Amit Jadhav',
      course: 'PLC & SCADA',
      company: 'Siemens',
      package: '₹5.8 LPA',
      year: '2026'
    },

    {
      image: '/student-image4.jpg',
      name: 'Priya Deshmukh',
      course: 'Data Science',
      company: 'Infosys',
      package: '₹7.5 LPA',
      year: '2026'
    },

    {
      image: '/student-image5.jpg',
      name: 'Akash Shinde',
      course: 'AutoCAD Civil',
      company: 'L&T',
      package: '₹4.8 LPA',
      year: '2026'
    },

    {
      image: '/student-image6.jpg',
      name: 'Pooja More',
      course: 'Python',
      company: 'Capgemini',
      package: '₹6.0 LPA',
      year: '2026'
    },
    {
      image: '/student-image7.jpg',
      name: 'Priya Sharma',
      course: 'Java Full Stack',
      company: 'Infosys',
      package: '₹5.8 LPA',
      year: '2026'
    },
    {
      image: '/student-image8.jpg',
      name: 'Amit Deshmukh',
      course: 'Python Full Stack',
      company: 'Wipro',
      package: '₹5.2 LPA',
      year: '2026'
    },
    {
      image: '/student-image9.jpg',
      name: 'Sneha Jadhav',
      course: 'Data Science',
      company: 'Accenture',
      package: '₹7.5 LPA',
      year: '2026'
    },
    {
      image: '/student-image10.webp',
      name: 'Rohit Kale',
      course: 'MERN Stack Development',
      company: 'Capgemini',
      package: '₹6.4 LPA',
      year: '2026'
    },
    {
      image: '/student-image11.jpg',
      name: 'Pooja Pawar',
      course: 'UI/UX Design',
      company: 'Cognizant',
      package: '₹4.9 LPA',
      year: '2026'
    },
    {
      image: '/student-image12.webp',
      name: 'Akash Patil',
      course: 'Angular Development',
      company: 'Tech Mahindra',
      package: '₹6.8 LPA',
      year: '2026'
    }

  ];

  // =====================================================
  // Hiring Partners
  // =====================================================

  companies = [
    {
      name: 'Accenture',
      logo: '/company-logo-accenture4.jpg'
    },
    {
      name: 'Bajaj Auto',
      logo: '/company-logo-Bajaj10.jpg'
    },
    {
      name: 'Bosch',
      logo: '/company-logo-bosch9.jpg'
    },
    {
      name: 'Capgemini',
      logo: '/company-logo-capgemini3.jpg'
    },
    {
      name: 'Infosys',
      logo: '/company-logo-Infosys2.jpg'
    },
    {
      name: 'Mahindra',
      logo: '/company-logo-mahindra11.jpg'
    },
    {
      name: 'Persistent',
      logo: '/company-logo-persistent12.jpg'
    },
    {
      name: 'Siemens',
      logo: '/company-logo-simense8.jpg'
    },
    {
      name: 'Tata Motors',
      logo: '/company-logo-tata-motors7.jpg'
    },
    {
      name: 'TCS',
      logo: '/company-logo-tcs1.jpg'
    },
    {
      name: 'Tech Mahindra',
      logo: '/company-logo-tech-mahindra6.jpg'
    },
    {
      name: 'Wipro',
      logo: '/company-logo-wipro5.jpg'
    }
  ];



}
