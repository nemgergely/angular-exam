import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { User } from '../../../core/models/user-model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register-component',
  imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatButtonModule, RouterLink, FormsModule, MatSnackBarModule],
  templateUrl: './register-component.html',
  styleUrl: './register-component.scss',
})
export class RegisterComponent {

  formGroup = new FormGroup({
    name: new FormControl<string>('', [Validators.required]),
    email: new FormControl<string>('', [Validators.required, Validators.email]),
    password: new FormControl<string>('', [Validators.required]), 
    passwordAgain: new FormControl<string>('', [Validators.required])
  });

  constructor(
    private authService: AuthService,
    private router: Router, 
    private snackBar: MatSnackBar
  ) {}

  submit() {
    if (this.formGroup.invalid) {
      return;
    }

    if (this.formGroup.value.password !== this.formGroup.value.passwordAgain) {
      this.snackBar.open('A jelszavak nem egyeznek', 'OK', {duration: 5000});
      return;
    }

    const user: User = {
      name: this.formGroup.value.name!, 
      email: this.formGroup.value.email!, 
      password: this.formGroup.value.password!
    };
    this.authService.register(user);
    this.router.navigate(['/auth/login']);
  }
}
