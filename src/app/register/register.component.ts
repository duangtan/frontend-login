import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  username = '';
  password = '';
  errorMessage = '';


  constructor(private auth: AuthService ,private router: Router) {}

  register(){
    this.errorMessage = '';

    this.auth.register({
      username: this.username,
      password: this.password
    }).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: () => {
        this.errorMessage = 'Username already exists';
      }
    });
  }
}
