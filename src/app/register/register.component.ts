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
      error: (err) => {
        if(err.status === 401){
          this.errorMessage = 'Username already exists';
        }
        else if(err.status === 0){
          this.errorMessage = 'Cannot connect to server';
        }
        else if(err.status === 500){
          this.errorMessage = 'Server error, try again later';
        }
        else{
          this.errorMessage = 'Unexpected error occurred';
        }

      }
    });
  }
}
