import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy',
  imports: [RouterLink],
  template: `
    <main>
      <h1>Política de privacidade</h1>
      <p>O texto da política de privacidade ainda será publicado.</p>
      <a routerLink="/auth/login">Voltar</a>
    </main>
  `,
  styles: `
    main {
      max-width: 640px;
      margin: 0 auto;
      padding: 48px 20px;
    }
  `,
})
export class Privacy {}
