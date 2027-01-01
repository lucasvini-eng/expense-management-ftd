import { Component, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-password-input',
  imports: [ReactiveFormsModule],
  template: `
    <input
      class="control"
      [id]="inputId()"
      [type]="visible() ? 'text' : 'password'"
      [formControl]="control()"
      [placeholder]="placeholder()"
      [attr.autocomplete]="autocomplete()"
      [attr.aria-invalid]="invalid()"
      [attr.aria-describedby]="invalid() ? inputId() + '-error' : null"
    />
    <button
      type="button"
      (click)="visible.set(!visible())"
      [attr.aria-label]="visible() ? 'Ocultar senha' : 'Mostrar senha'"
      [attr.aria-pressed]="visible()"
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        aria-hidden="true"
      >
        <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
        <circle cx="12" cy="12" r="2.8" />
        @if (visible()) {
          <path d="M4 4l16 16" />
        }
      </svg>
    </button>
  `,
  styles: `
    :host {
      position: relative;
      display: block;
    }
    .control {
      padding-right: 52px;
    }
    button {
      position: absolute;
      top: 50%;
      right: 4px;
      transform: translateY(-50%);
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      background: none;
      border: 0;
      border-radius: 6px;
      cursor: pointer;
      color: var(--muted);
    }
  `,
})
export class PasswordInput {
  readonly control = input.required<FormControl<string>>();
  readonly inputId = input.required<string>();
  readonly placeholder = input('');
  readonly autocomplete = input('current-password');
  readonly invalid = input(false);
  protected readonly visible = signal(false);
}
