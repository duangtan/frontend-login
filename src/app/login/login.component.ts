import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username = '';
  password = '';
  errorMessage = '';


  constructor(private auth: AuthService, private router: Router) {}

  login(){
    this.errorMessage = '';

    this.auth.login({
      username: this.username,
      password: this.password
    }).subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: (err) => {
        if(err.status === 401){
          this.errorMessage = 'Username or password incorrect';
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
