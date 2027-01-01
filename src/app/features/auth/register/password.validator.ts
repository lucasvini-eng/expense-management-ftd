import { ValidatorFn } from '@angular/forms';

/** Mesma política do backend (ValidationConstants). */
const PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,72}$/;

export const strongPassword: ValidatorFn = ({ value }) =>
  !value || PASSWORD.test(value) ? null : { weakPassword: true };
