import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  showError: boolean = false;

  constructor(private router: Router, private userService: UserService) {}

  onSubmit() {
    if (!this.username.trim() || !this.password.trim()) {
      this.showError = true;
      return;
    }
    this.showError = false;

    // Guardar el nombre de usuario en el servicio
    this.userService.setUsername(this.username.trim());

    // Redirigir a contenido principal
    this.router.navigate(['/contenido-principal']);
  }
}
