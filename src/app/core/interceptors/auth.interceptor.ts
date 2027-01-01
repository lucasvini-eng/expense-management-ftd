import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';

const withToken = (req: HttpRequest<unknown>, token: string) =>
  req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });

/** Envia o Bearer nas rotas protegidas e renova o token uma vez em caso de 401. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Nunca envia o token para outros domínios nem para os endpoints públicos de /auth.
  if (!req.url.startsWith(`${environment.apiUrl}/`) || req.url.includes('/auth/')) {
    return next(req);
  }

  const auth = inject(AuthService);
  const router = inject(Router);
  const sent = auth.accessToken;

  return next(sent ? withToken(req, sent) : req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401 || !auth.isAuthenticated()) return throwError(() => error);

      // Outra requisição já renovou o token: apenas repete com o novo.
      const current = auth.accessToken!;
      if (current !== sent) return next(withToken(req, current));

      return auth.refresh().pipe(
        catchError((refreshError) => {
          if (!auth.isAuthenticated()) router.navigateByUrl('/auth/login');
          return throwError(() => refreshError);
        }),
        switchMap((token) => next(withToken(req, token))),
      );
    }),
  );
};
