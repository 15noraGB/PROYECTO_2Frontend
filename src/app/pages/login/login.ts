import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  isRegisterMode = signal(false);
  username = '';
  email = '';
  password = '';
  errorMsg = signal('');
  successMsg = signal('');

  toggleMode() {
    this.isRegisterMode.update((v) => !v);
    this.errorMsg.set('');
    this.successMsg.set('');
  }

  onSubmit() {
    this.errorMsg.set('');
    this.successMsg.set('');

    if (this.isRegisterMode()) {
      this.auth.register({
        username: this.username,
        email: this.email,
        password: this.password
      }).subscribe({
        next: () => {
          this.successMsg.set('Cuenta creada. Ya puedes iniciar sesión.');
          this.isRegisterMode.set(false);
          this.password = '';
        },
        error: (err) => {
          this.errorMsg.set(err.error?.error || 'Error al registrar el usuario');
        }
      });
    } else {
      this.auth.login({
        username: this.username,
        password: this.password
      }).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.errorMsg.set(err.error?.error || 'Credenciales incorrectas');
        }
      });
    }
  }
}