import { Component } from '@angular/core';
import { DashboardHeaderComponent } from '../../layout/dashboard-header/dashboard-header.component';
import { SidebarComponent } from '../../layout/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { FormGroup, FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

 
  form!: FormGroup;
  editMode = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
    this.patchStudent();
  }

  createForm() {
    this.form = this.fb.group({

      profile: this.fb.group({
        studentId: [''],
        dateJoined: [''],
        name: [''],
        dob: [''],
        email: [''],
        mobile: [''],
        birthPlace: [''],
        branch: [''],
        wallet: [0],
        photo: ['']
      }),

      address: this.fb.group({
        type: [''],
        line1: [''],
        line2: [''],
        city: [''],
        state: [''],
        pincode: ['']
      }),

      education: this.fb.group({
        status: [''],
        qualification: [''],
        technical: ['']
      }),

      guardian: this.fb.group({
        father: [''],
        mother: [''],
        contact: ['']
      }),

      other: this.fb.group({
        aadhar: [''],
        marital: [''],
        caste: ['']
      })
    });
  }

  // 🔥 patchValue like API response
  patchStudent() {
    this.form.patchValue({
      profile: {
        studentId: 3564,
        dateJoined: '2024-12-27',
        name: 'Ajinkya Padmakar Thombre',
        dob: '2008-09-24',
        email: 'padmakarthombare641@gmail.com',
        mobile: '9823354120',
        birthPlace: 'Naregaon',
        branch: 'Education CAD & IT Trainings, CIDCO',
        wallet: 0,
        photo: 'https://i.pravatar.cc/150?img=15'
      },

      address: {
        type: 'Permanent',
        line1: 'Road No.1',
        line2: 'Gopal Kirana Store',
        city: 'Sambhajinagar',
        state: 'MA',
        pincode: '431006'
      },

      education: {
        status: 'Fresher',
        qualification: '11th',
        technical: 'N'
      },

      guardian: {
        father: 'Padmakar Thombre',
        mother: 'Meera',
        contact: '9823354120'
      },

      other: {
        aadhar: '697592433088',
        marital: 'Single',
        caste: 'Maratha'
      }
    });
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  save() {
    console.log(this.form.value);
    this.editMode = false;
  }
}
