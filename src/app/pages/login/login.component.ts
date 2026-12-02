import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  isLoggedIn = false;

  constructor(
    private authService : AuthService,
    private router : Router
  ) {}

  onLogin() : void{
    this.authService.login();
    this.isLoggedIn = this.authService.isLoggedIn();
    this.router.navigate(['/admin'])
  }

  onLogout() : void{
    this.authService.logout();
    this.isLoggedIn = this.authService.isLoggedIn();
  }
}
