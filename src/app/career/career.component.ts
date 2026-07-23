import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-career',
  imports: [CommonModule],
  templateUrl: './career.component.html',
  styleUrl: './career.component.css'
})
export class CareerComponent {
  // ================= HERO STATS =================

  stats = [
    {
      value: '1000+',
      title: 'Students Trained'
    },
    {
      value: '50+',
      title: 'Training Programs'
    },
    {
      value: '25+',
      title: 'Industry Experts'
    },
    {
      value: '100%',
      title: 'Placement Support'
    }
  ];

  // ================= WHY JOIN US =================

  benefits = [

    {
      icon: 'fa-solid fa-money-bill-trend-up',
      title: 'Competitive Salary',
      description: 'Attractive salary package with yearly performance appraisal.'
    },

    {
      icon: 'fa-solid fa-graduation-cap',
      title: 'Learning & Development',
      description: 'Free technical certifications and faculty development programs.'
    },

    {
      icon: 'fa-solid fa-rocket',
      title: 'Career Growth',
      description: 'Excellent opportunities for promotions and leadership roles.'
    },

    {
      icon: 'fa-solid fa-award',
      title: 'Recognition',
      description: 'Monthly and annual employee appreciation awards.'
    },

    {
      icon: 'fa-solid fa-users',
      title: 'Friendly Environment',
      description: 'Supportive culture with collaborative teamwork.'
    },

    {
      icon: 'fa-solid fa-heart',
      title: 'Work Life Balance',
      description: 'Flexible working environment and paid leave.'
    }

  ];

  // ================= COMPANY VALUES =================

  culture = [

    {
      icon: 'fa-solid fa-lightbulb',
      title: 'Innovation'
    },

    {
      icon: 'fa-solid fa-book-open',
      title: 'Continuous Learning'
    },

    {
      icon: 'fa-solid fa-handshake',
      title: 'Integrity'
    },

    {
      icon: 'fa-solid fa-users',
      title: 'Team Work'
    },

    {
      icon: 'fa-solid fa-star',
      title: 'Excellence'
    },

    {
      icon: 'fa-solid fa-user-graduate',
      title: 'Student First'
    }

  ];

  // ================= OPEN POSITIONS =================

  jobs = [

    {
      title: 'Angular Trainer',
      department: 'Information Technology',
      type: 'Full Time',
      experience: '1-3 Years',
      location: 'Chh. Sambhajinagar',
      salary: '₹3.5 - ₹6 LPA',
      icon: 'fa-brands fa-angular'
    },

    {
      title: 'Node.js Trainer',
      department: 'Information Technology',
      type: 'Full Time',
      experience: '2+ Years',
      location: 'Chh. Sambhajinagar',
      salary: '₹4 - ₹7 LPA',
      icon: 'fa-brands fa-node-js'
    },

    {
      title: 'Python Trainer',
      department: 'Software Development',
      type: 'Full Time',
      experience: '1+ Year',
      location: 'Chh. Sambhajinagar',
      salary: '₹3 - ₹6 LPA',
      icon: 'fa-brands fa-python'
    },

    {
      title: 'Java Trainer',
      department: 'Programming',
      type: 'Full Time',
      experience: '2+ Years',
      location: 'Chh. Sambhajinagar',
      salary: '₹4 - ₹7 LPA',
      icon: 'fa-brands fa-java'
    },

    {
      title: 'Mechanical CAD Trainer',
      department: 'Mechanical',
      type: 'Full Time',
      experience: '2+ Years',
      location: 'Chh. Sambhajinagar',
      salary: '₹3 - ₹5 LPA',
      icon: 'fa-solid fa-gears'
    },

    {
      title: 'Civil CAD Trainer',
      department: 'Civil',
      type: 'Full Time',
      experience: '2+ Years',
      location: 'Chh. Sambhajinagar',
      salary: '₹3 - ₹5 LPA',
      icon: 'fa-solid fa-building'
    },

    {
      title: 'Electrical PLC Trainer',
      department: 'Electrical',
      type: 'Full Time',
      experience: '2+ Years',
      location: 'Chh. Sambhajinagar',
      salary: '₹4 - ₹6 LPA',
      icon: 'fa-solid fa-bolt'
    },

    {
      title: 'Digital Marketing Executive',
      department: 'Marketing',
      type: 'Full Time',
      experience: '1+ Year',
      location: 'Chh. Sambhajinagar',
      salary: '₹2.5 - ₹5 LPA',
      icon: 'fa-solid fa-chart-line'
    },

    {
      title: 'Graphic Designer',
      department: 'Creative',
      type: 'Full Time',
      experience: '1+ Year',
      location: 'Chh. Sambhajinagar',
      salary: '₹2.5 - ₹4 LPA',
      icon: 'fa-solid fa-palette'
    },

    {
      title: 'Admission Counsellor',
      department: 'Admissions',
      type: 'Full Time',
      experience: 'Freshers / Experienced',
      location: 'Chh. Sambhajinagar',
      salary: '₹2.5 - ₹4.5 LPA',
      icon: 'fa-solid fa-headset'
    },

    {
      title: 'HR Executive',
      department: 'Human Resources',
      type: 'Full Time',
      experience: '1+ Year',
      location: 'Chh. Sambhajinagar',
      salary: '₹3 - ₹5 LPA',
      icon: 'fa-solid fa-user-tie'
    },

    {
      title: 'Business Development Executive',
      department: 'Sales',
      type: 'Full Time',
      experience: '1+ Year',
      location: 'Chh. Sambhajinagar',
      salary: '₹3 - ₹6 LPA',
      icon: 'fa-solid fa-briefcase'
    }

  ];

  // ================= HIRING PROCESS =================

  hiringProcess = [

    {
      step: '01',
      title: 'Apply Online'
    },

    {
      step: '02',
      title: 'Resume Screening'
    },

    {
      step: '03',
      title: 'Technical Interview'
    },

    {
      step: '04',
      title: 'Demo Session'
    },

    {
      step: '05',
      title: 'HR Interview'
    },

    {
      step: '06',
      title: 'Offer Letter'
    }

  ];

  // ================= EMPLOYEE BENEFITS =================

  employeeBenefits = [

    'Performance Bonus',
    'Paid Holidays',
    'Medical Leave',
    'Annual Increment',
    'Technical Workshops',
    'Certification Sponsorship',
    'Flexible Working Hours',
    'Employee Recognition',
    'Team Outings',
    'Festival Celebrations',
    'Modern Computer Labs',
    'Career Development'

  ];

  // ================= TESTIMONIALS =================

  testimonials = [

    {
      name: 'Rohit Sharma',
      designation: 'Senior Software Trainer',
      image: 'assets/images/team1.jpg',
      review: 'ABC Trainings provides an excellent learning environment with outstanding career growth opportunities.'
    },

    {
      name: 'Priya Patil',
      designation: 'HR Executive',
      image: 'assets/images/team2.jpg',
      review: 'The management is supportive and the work culture is truly inspiring.'
    },

    {
      name: 'Amit Deshmukh',
      designation: 'Mechanical Trainer',
      image: 'assets/images/team3.jpg',
      review: 'A wonderful place to teach, learn and grow professionally.'
    }

  ];

  // ================= FAQs =================

  faqs = [

    {
      question: 'Do you hire freshers?',
      answer: 'Yes. Freshers are welcome for selected positions based on their skills.'
    },

    {
      question: 'Is there any training for new employees?',
      answer: 'Yes. Every employee undergoes an induction and technical training program.'
    },

    {
      question: 'What is the interview process?',
      answer: 'Application → Technical Round → Demo Session → HR Interview.'
    },

    {
      question: 'Do you provide performance bonuses?',
      answer: 'Yes. Performance-based incentives are provided regularly.'
    }

  ];

}
