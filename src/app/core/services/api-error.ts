import { HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ApiErrorResponse } from '../models/auth.models';

export function apiErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return `Não foi possível conectar à API (${environment.apiUrl}). Verifique se o Spring Boot está em execução.`;
  }
  if (error.status === 429) {
    const seconds = error.headers.get('Retry-After');
    return `Muitas tentativas. Tente novamente ${seconds ? `em ${seconds} segundos` : 'em instantes'}.`;
  }
  const body = error.error as ApiErrorResponse | null;
  const details = body?.errors?.map((e) => e.message).join(' ');
  return details || body?.message || 'Ocorreu um erro inesperado. Tente novamente.';
}
