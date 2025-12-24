import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginResponse } from '../../models/user.model';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    loginForm: FormGroup;
    isLoading = false;
    errorMessage = '';
    successMessage = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required]
        });
    }

    onSubmit(): void {
        if (this.loginForm.valid) {
            this.isLoading = true;
            this.errorMessage = '';
            this.successMessage = '';

            this.authService.login(this.loginForm.value).subscribe({
                next: (response: LoginResponse) => {
                    this.isLoading = false;
                    this.successMessage = response.message || 'Connexion réussie !';

                    // Stocker l'id et le rôle directement depuis la réponse
                    localStorage.setItem('userId', response.id.toString());
                    localStorage.setItem('role', response.role);
                    localStorage.setItem('firstName', response.firstName);
                    localStorage.setItem('lastName', response.lastName);

                    setTimeout(() => {
                        this.router.navigate(['/dashboard']);
                    }, 1500);
                },
                error: (error) => {
                    this.isLoading = false;
                    this.errorMessage = error.error?.message || 'Email ou mot de passe incorrect';
                }
            });
        } else {
            Object.keys(this.loginForm.controls).forEach(key => {
                this.loginForm.get(key)?.markAsTouched();
            });
        }
    }

    getErrorMessage(fieldName: string): string {
        const control = this.loginForm.get(fieldName);
        if (control?.hasError('required')) {
            return 'Ce champ est requis';
        }
        if (control?.hasError('email')) {
            return 'Email invalide';
        }
        return '';
    }
}
