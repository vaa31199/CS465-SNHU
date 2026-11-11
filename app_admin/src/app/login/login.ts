import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-login',
  standalone: true,
  styleUrl: './login.css',
  templateUrl: './login.html',
})

export class Login implements OnInit {
  public formError = signal<string>('');
  submitted = false;

  credentials = {
    name: '',
    email: '',
    password: ''
  }

  constructor(
    private router: Router,
    private authenticationService: Authentication
  ) { }

  ngOnInit(): void {
  }

  public onLoginSubmit(): void {
    console.log('Submit clicked. Credentials:', this.credentials);
    this.formError.set('');
    if (!this.credentials.email || !this.credentials.password || !this.credentials.name) {
      console.log('Validation failed: Missing Field.');
      this.formError.set('All fields are required, please try again');
      this.router.navigateByUrl('#'); // Return to login page
    } else {
      console.log('Validation passed: Calling doLogin()');
      this.doLogin();
    }
  }

  private doLogin(): void {
    let newUser = {
      name: this.credentials.name,
      email: this.credentials.email
    } as User;

    this.authenticationService.login(newUser, this.credentials.password).subscribe({
      next: () => {
        if(this.authenticationService.isLoggedIn()) {
          this.router.navigate(['']);
        }
      },
      error: (err) => {
        console.error('Login Error: ', err);
        this.formError.set('Invalid login credentials.');
      }
    });

  }

}
