import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Gender, TrainingMode, Course } from './enum';
@Component({
  selector: 'app-student-registration',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './student-registration.component.html',
  styleUrl: './student-registration.component.css'
})
export class StudentRegistrationComponent {

    Gender = Gender;
  TrainingMode = TrainingMode;
  Course = Course;
   student: any = {
    name: '',
    mobile: '',
    parentMobile: '',
    email: '',
    gender: '' as Gender,
    dob: '',
    address: '',
    city: '',
    state: '',
    qualification: '',
    college: '',
    course: '' as Course,
    mode: '' as TrainingMode,
    aadhaar: '',
    password: ''
  };

  submitForm() {
    console.log("Student Registration Data:", this.student);
    alert("Form Submitted Successfully ✅");
  }
}
