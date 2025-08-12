import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatDialogModule,
    MatIconModule
  ],
  template: `
    <div class="register-container">
      <mat-card class="register-card">
        <mat-card-header>
          <mat-card-title>{{ getRoleTitle() }} Registration</mat-card-title>
          <mat-card-subtitle>Create your account to start booking courier services</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="registerForm" (ngSubmit)="register()" class="register-form">
            <!-- Role Selection at the top -->
            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Select Role</mat-label>
                <mat-select formControlName="role">
                  <mat-option value="CUSTOMER">Customer</mat-option>
                  <mat-option value="OFFICER">Officer</mat-option>
                </mat-select>
                <mat-error *ngIf="registerForm.get('role')?.hasError('required')">
                  Please select a role
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>{{ getRoleTitle() }} Name</mat-label>
                <input matInput formControlName="customerName" placeholder="Enter your full name">
                <mat-error *ngIf="registerForm.get('customerName')?.hasError('required')">
                  Name is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('customerName')?.hasError('minlength')">
                  Name must be at least 2 characters
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Email</mat-label>
                <input matInput formControlName="email" type="email" placeholder="Enter your email">
                <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
                  Email is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('email') || registerForm.get('email')?.hasError('invalidEmailFormat')">
                  Please enter a valid email format (e.g., user&#64;example.com)
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('invalidEmailDomain')">
                  Please enter a valid email domain
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('emailExists')">
                  This email is already registered. Please use a different email.
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="country-code">
                <mat-label>Country Code</mat-label>
                <input matInput formControlName="countryCode" placeholder="+91">
                <mat-error *ngIf="registerForm.get('countryCode')?.hasError('required')">
                  Country code is required
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="mobile-number">
                <mat-label>Mobile Number</mat-label>
                <input matInput formControlName="mobileNumber" placeholder="Enter 10-digit mobile number">
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('required')">
                  Mobile number is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('pattern')">
                  Mobile number must be 10 digits starting with 6-9
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('minlength')">
                  Mobile number must be 10 digits
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('maxlength')">
                  Mobile number must be 10 digits
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Address</mat-label>
                <textarea matInput formControlName="address" rows="3" placeholder="Enter your complete address"></textarea>
                <mat-error *ngIf="registerForm.get('address')?.hasError('required')">
                  Address is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('address')?.hasError('minlength')">
                  Address must be at least 10 characters
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Get Updates Dropdown 
            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Get Updates Via</mat-label>
                <mat-select formControlName="getUpdatesVia">
                  <mat-option value="EMAIL">Email</mat-option>
                  <mat-option value="SMS">SMS</mat-option>
                  <mat-option value="BOTH">Both</mat-option>
                </mat-select>
                <mat-error *ngIf="registerForm.get('getUpdatesVia')?.hasError('required')">
                  Please select how you want to receive updates
                </mat-error>
              </mat-form-field>
            </div> -->
            <div class="form-row">
  <mat-form-field appearance="outline" class="full-width">
    <mat-label>Preference</mat-label>
    <input 
      matInput 
      formControlName="preference" 
      placeholder="Enter your preference" 
    />
    <mat-error *ngIf="registerForm.get('preference')?.hasError('required')">
      Preference is required
    </mat-error>
    <mat-error *ngIf="registerForm.get('preference')?.hasError('minlength')">
      Preference must be at least 3 characters
    </mat-error>
  </mat-form-field>
</div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Password</mat-label>
                <input matInput [type]="showPassword ? 'text' : 'password'" 
                       formControlName="password" placeholder="Enter password"
                       (input)="checkPasswordMatch()">
                <button mat-icon-button matSuffix (click)="togglePasswordVisibility()" 
                        [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showPassword">
                  <mat-icon>{{ showPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
                <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
                  Password is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('password')?.hasError('minlength')">
                  Password must be at least 8 characters
                </mat-error>
                <mat-error *ngIf="registerForm.get('password')?.hasError('pattern')">
                  Password must contain uppercase, lowercase, number, and special character
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Confirm Password</mat-label>
                <input matInput [type]="showConfirmPassword ? 'text' : 'password'" 
                       formControlName="confirmPassword" placeholder="Confirm password"
                       (input)="checkPasswordMatch()">
                <button mat-icon-button matSuffix (click)="toggleConfirmPasswordVisibility()" 
                        [attr.aria-label]="'Hide confirm password'" [attr.aria-pressed]="showConfirmPassword">
                  <mat-icon>{{ showConfirmPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
                <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('required')">
                  Confirm password is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('passwordMismatch')">
                  Passwords do not match
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Password Match Indicator -->
            <div class="password-match-indicator" *ngIf="registerForm.get('confirmPassword')?.value">
              <div class="match-status" [class.matched]="passwordsMatch" [class.mismatched]="!passwordsMatch">
                <mat-icon>{{ passwordsMatch ? 'check_circle' : 'error' }}</mat-icon>
                <span>{{ passwordsMatch ? 'Passwords match' : 'Passwords do not match' }}</span>
              </div>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="registerForm.invalid || isLoading"
                      class="register-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Register</span>
              </button>
            </div>
          </form>

          <div class="login-link">
            <p>Already have an account? <a routerLink="/login" class="login-link-text">Login here</a></p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>

    <!-- Success Popup Dialog -->
    <div *ngIf="showSuccessPopup" class="success-popup-overlay">
      <div class="success-popup">
        <div class="success-header">
          <h2>🎉 Registration Successful!</h2>
        </div>
        <div class="success-content">
          <div class="user-info">
            <p><strong>Name:</strong> {{ registrationData?.customerName }}</p>
            <p><strong>Email:</strong> {{ registrationData?.email }}</p>
            <p><strong>{{ registrationData?.role === 'CUSTOMER' ? 'Customer' : 'Officer' }} ID:</strong> {{ registrationData?.uniqueId }}</p>
          </div>
          <div class="success-message">
            <p>Your account has been created successfully!</p>
            <p>Please use your {{ registrationData?.role === 'CUSTOMER' ? 'Customer' : 'Officer' }} ID to login.</p>
          </div>
        </div>
        <div class="success-actions">
          <button mat-raised-button color="primary" (click)="goToLogin()">
            Go to Login
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
  .register-container {
    padding: 28px;
    max-width: 720px;
    margin: 40px auto;
    background: linear-gradient(135deg, rgba(0,150,136,0.08), rgba(255,152,0,0.08));
    border-radius: var(--border-radius);
    animation: fadeIn .45s ease-in-out both;
    box-shadow: 0 10px 30px rgba(0,150,136,0.12);
  }

  .register-card {
    margin-bottom: 20px;
    background: linear-gradient(145deg, var(--surface-color), rgba(255,255,255,0.92));
    border-radius: var(--border-radius);
    box-shadow: 0 8px 24px rgba(0,150,136,0.15);
    border: 2px solid rgba(0,150,136,0.15);
    backdrop-filter: blur(8px);
    padding: 20px;
    transition: transform .25s ease, box-shadow .25s ease;
  }
  .register-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 30px rgba(0,150,136,0.25);
  }

  .register-form {
    margin-top: 16px;
  }

  .form-row {
    display: flex;
    gap: 16px;
    margin-bottom: 20px;
  }

  .country-code {
    flex: 0 0 120px;
  }

  .mobile-number {
    flex: 1;
  }

  .full-width {
    width: 100%;
  }

  .mat-mdc-form-field {
    width: 100%;
    background: rgba(0,150,136,0.05);
    border-radius: 10px;
    padding: 4px 8px;
    border: 1px solid rgba(0,150,136,0.2);
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 24px;
  }

  .register-button {
    padding: 12px 30px;
    font-size: 1.06rem;
    font-weight: 600;
    border-radius: 10px;
    color: #fff;
    background: linear-gradient(135deg, var(--primary-color), #35b7a6);
    box-shadow: 0 10px 22px rgba(0,150,136,0.24);
    transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
  }
  .register-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px rgba(0,150,136,0.3);
    filter: brightness(1.05);
  }

  .login-link {
    text-align: center;
    margin-top: 24px;
    color: var(--text-secondary);
  }

  .login-link-text {
    color: var(--accent-color);
    text-decoration: none;
    font-weight: 600;
    padding: 8px 6px;
    border-radius: 6px;
    background: rgba(255,152,0,0.08);
    transition: background-color .25s ease, transform .25s ease;
  }
  .login-link-text:hover {
    background-color: rgba(255,152,0,0.15);
    transform: translateY(-1px);
  }

  /* Success Popup Styles */
  .success-popup-overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(0,0,0,.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    animation: fadeIn .25s ease both;
  }

  .success-popup {
    background: linear-gradient(145deg, #ffffff, rgba(255,255,255,0.9));
    border-radius: 16px;
    padding: 28px;
    max-width: 520px;
    width: 92%;
    text-align: center;
    box-shadow: 0 18px 44px rgba(0,150,136,0.28);
    border: 2px solid var(--success-color);
    backdrop-filter: blur(10px);
    animation: slideUp .35s ease both, glowPulse 2s infinite ease-in-out;
  }

  .success-header h2 {
    color: var(--success-color);
    margin: 0 0 16px 0;
    font-size: 1.7rem;
    letter-spacing: .2px;
  }

  .success-content {
    margin-bottom: 22px;
  }

  .user-info {
    background-color: rgba(0,150,136,0.05);
    padding: 16px;
    border-radius: 10px;
    margin-bottom: 18px;
    text-align: left;
    border-left: 4px solid var(--primary-color);
  }

  .user-info p {
    margin: 8px 0;
    font-size: 0.98rem;
    color: var(--text-primary);
  }

  .success-message {
    color: var(--text-secondary);
    font-size: 0.98rem;
  }

  .success-message p {
    margin: 5px 0;
  }

  .success-actions {
    display: flex;
    justify-content: center;
    gap: 12px;
  }

  .success-actions button {
    padding: 10px 22px;
    font-size: 1rem;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--accent-color), #ffb57a);
    color: #fff;
    box-shadow: 0 8px 18px rgba(255,152,0,0.25);
    transition: transform .2s ease, box-shadow .2s ease;
  }
  .success-actions button:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px rgba(255,152,0,0.3);
  }

  /* Password Match Indicator Styles */
  .password-match-indicator {
    margin: 10px 0;
    padding: 10px;
    border-radius: 8px;
    font-size: 0.92rem;
  }

  .match-status {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .match-status.matched {
    color: var(--success-color);
    background-color: rgba(67,160,71,0.12);
    padding: 8px 12px;
    border-radius: 8px;
    border-left: 4px solid var(--success-color);
  }

  .match-status.mismatched {
    color: var(--warn-color);
    background-color: rgba(229,57,53,0.12);
    padding: 8px 12px;
    border-radius: 8px;
    border-left: 4px solid var(--warn-color);
  }

  .match-status mat-icon {
    font-size: 18px;
    width: 18px;
    height: 18px;
  }

  /* Password field button styles */
  .mat-form-field-suffix button {
    color: var(--text-secondary);
    transition: color .2s ease, transform .2s ease;
  }
  .mat-form-field-suffix button:hover {
    color: var(--primary-color);
    transform: translateY(-1px);
  }

  /* Animations */
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(.98); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 18px 44px rgba(0,150,136,0.28); }
    50% { box-shadow: 0 18px 44px rgba(0,150,136,0.48); }
  }

  /* Responsive */
  @media (max-width: 768px) {
    .register-container { padding: 20px; margin: 20px auto; }
    .form-row { flex-direction: column; gap: 12px; }
    .country-code, .mobile-number { flex: 1 1 auto; }
  }
`]


})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  showSuccessPopup = false;
  registrationData: any;
  showPassword = false;
  showConfirmPassword = false;
  passwordsMatch = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.registerForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email, this.emailFormatValidator()]],
      mobileNumber: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]+$/)
      ]],
      confirmPassword: ['', Validators.required],
      countryCode: ['+91', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      role: ['CUSTOMER', Validators.required],
      getUpdatesVia: ['EMAIL', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  // Custom email format validator
  emailFormatValidator() {
    return (control: any) => {
      const email = control.value;
      if (!email) return null;
      
      // Basic email format validation
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        return { invalidEmailFormat: true };
      }
      
      // Check for common email providers and valid domains
      const domain = email.split('@')[1];
      if (domain && domain.length < 3) {
        return { invalidEmailDomain: true };
      }
      
      return null;
    };
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  checkPasswordMatch() {
    const password = this.registerForm.get('password')?.value;
    const confirmPassword = this.registerForm.get('confirmPassword')?.value;
    
    if (confirmPassword) {
      this.passwordsMatch = password === confirmPassword;
      
      // Update form validation
      if (password !== confirmPassword) {
        this.registerForm.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      } else {
        this.registerForm.get('confirmPassword')?.setErrors(null);
      }
    } else {
      this.passwordsMatch = false;
    }
  }

  register() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const registerData = this.registerForm.value;

      console.log('Registering user:', registerData);

      this.authService.register(registerData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          console.log('Registration response:', response);
          
          if (response.success) {
            this.registrationData = response; // Store the entire response
            this.showSuccessPopup = true;
          } else {
            // Handle specific error messages
            let errorMessage = response.message || 'Registration failed';
            if (errorMessage.includes('Email already registered')) {
              errorMessage = 'This email is already registered. Please use a different email or try logging in.';
              // Clear the email field to help user
              this.registerForm.get('email')?.setValue('');
            }
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Registration error:', error);
          
          let errorMessage = 'Registration failed. Please try again.';
          
          // Handle specific HTTP errors
          if (error.status === 400) {
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
              if (errorMessage.includes('Email already registered')) {
                errorMessage = 'This email is already registered. Please use a different email or try logging in.';
                // Clear the email field to help user
                this.registerForm.get('email')?.setValue('');
              }
            }
          } else if (error.status === 409) {
            errorMessage = 'This email is already registered. Please use a different email or try logging in.';
            // Clear the email field to help user
            this.registerForm.get('email')?.setValue('');
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  getRoleTitle(): string {
    const role = this.registerForm.get('role')?.value;
    return role === 'CUSTOMER' ? 'Customer' : 'Officer';
  }
} 