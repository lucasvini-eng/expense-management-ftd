import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css',
})
export class AuthLayout {
  /** Dados ilustrativos do painel (altura em px, como no Figma). */
  protected readonly bars = [
    { month: 'JAN', height: 66 },
    { month: 'FEV', height: 49 },
    { month: 'MAR', height: 76 },
    { month: 'ABR', height: 58 },
    { month: 'MAI', height: 70 },
    { month: 'JUN', height: 62 },
  ];
}
