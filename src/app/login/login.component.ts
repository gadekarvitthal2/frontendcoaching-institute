import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [RouterLink,FormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginData = {
    username: '',
    password: '',
    role: ''
  };
constructor(private router:Router) {}
  login() {
    console.log('Login Data =>', this.loginData);
    this.router.navigate(['/pages/dashboard']);
    // later API call here
    // this.authService.login(this.loginData)
  }
}
