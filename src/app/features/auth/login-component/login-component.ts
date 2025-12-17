import { Component } from '@angular/core';
import { FormGroup, Validators, ReactiveFormsModule, FormControl, FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { MatError, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login-component',
  imports: [ReactiveFormsModule, MatLabel, MatError, MatButtonModule, MatFormFieldModule, MatInputModule, RouterLink, FormsModule, MatSnackBarModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss'
})
export class LoginComponent {

  formGroup = new FormGroup({
    email: new FormControl<string>('', [Validators.required, Validators.email]),
    password: new FormControl<string>('', [Validators.required])
  });
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router, 
    private snackBar: MatSnackBar
  ) {}

  submit() {
    const { email, password } = this.formGroup.value;

    if (this.authService.login(email!, password!)) {
      this.router.navigate(['../../data']);
    } else if (email !== '' || password !== '') {
      this.snackBar.open('Hibás email vagy jelszó', 'OK', {duration: 5000});
    } else {
      alert('Elérted a vendégeknek megengedett maximum 3 keresést');
    }
  }
}
