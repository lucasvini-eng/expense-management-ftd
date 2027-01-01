import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';
import { authInterceptor } from './auth.interceptor';

describe('autenticação HTTP', () => {
  const api = environment.apiUrl;
  const tokens = (n: number) => ({
    success: true,
    data: { accessToken: `a${n}`, refreshToken: `r${n}` },
  });
  let http: HttpClient;
  let backend: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'auth/login', children: [] }]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    auth.login({ email: 'a@b.com', password: 'x' }).subscribe();
    backend.expectOne(`${api}/auth/login`).flush(tokens(1));
  });

  afterEach(() => backend.verify());

  const unauthorized = { status: 401, statusText: 'Unauthorized' };

  it('define a mensagem de sucesso no login', () => {
    expect(auth.successMessage()).toBe('Login efetuado com sucesso!');
  });

  it('renova o token uma única vez para requisições simultâneas', () => {
    http.get(`${api}/a`).subscribe();
    http.get(`${api}/b`).subscribe();
    backend.expectOne(`${api}/a`).flush(null, unauthorized);
    backend.expectOne(`${api}/b`).flush(null, unauthorized);

    backend.expectOne(`${api}/auth/refresh`).flush(tokens(2));

    for (const path of ['a', 'b']) {
      const retry = backend.expectOne(`${api}/${path}`);
      expect(retry.request.headers.get('Authorization')).toBe('Bearer a2');
      retry.flush({});
    }
  });

  it('encerra a sessão quando o refresh é recusado', () => {
    http.get(`${api}/a`).subscribe({ error: () => undefined });
    backend.expectOne(`${api}/a`).flush(null, unauthorized);
    backend.expectOne(`${api}/auth/refresh`).flush(null, unauthorized);
    expect(auth.isAuthenticated()).toBe(false);
  });

  it('não envia o token para outros domínios', () => {
    http.get('https://example.com/x').subscribe();
    const req = backend.expectOne('https://example.com/x');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });
});
