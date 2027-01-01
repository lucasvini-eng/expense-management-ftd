import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { BusinessType } from '../../../core/models/auth.models';
import { apiErrorMessage } from '../../../core/services/api-error';
import { AuthService } from '../../../core/services/auth.service';
import { PasswordInput } from '../../../shared/components/password-input';
import { strongPassword } from './password.validator';

/** Obrigatório e não composto só de espaços. */
const required = [Validators.required, Validators.pattern(/.*\S.*/)];

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, PasswordInput],
  templateUrl: './register.html',
  styles: `
    h3 {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 0 0 12px;
      font-size: 0.6875rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--muted);
    }
    h3::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #cfd1cc;
    }
    select.control {
      appearance: none;
      cursor: pointer;
      padding-right: 40px;
      background: #fff
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%232d1438' stroke-width='1.5'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E")
        no-repeat right 16px center;
    }
    select.control:invalid,
    select.control.empty {
      color: var(--muted);
    }
  `,
})
export class Register {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    name: ['', required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, strongPassword]],
    companyName: ['', required],
    businessType: new FormControl<BusinessType | ''>('', {
      nonNullable: true,
      validators: Validators.required,
    }),
  });
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);

  protected invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  protected submit(): void {
    this.form.controls.email.setValue(this.form.controls.email.value.trim());
    this.form.markAllAsTouched();
    if (this.form.invalid || this.loading()) return;

    const value = this.form.getRawValue();
    this.loading.set(true);
    this.error.set(null);
    this.auth
      .register({
        ...value,
        name: value.name.trim(),
        companyName: value.companyName.trim(),
        businessType: value.businessType as BusinessType,
      })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => this.router.navigateByUrl('/inicio'),
        error: (e: HttpErrorResponse) => this.error.set(apiErrorMessage(e)),
      });
  }
}
