import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section>
      <h2>Accés</h2>
      @if (auth.user(); as user) {
        <p>Has iniciat sessió com a {{ user }}.</p>
        <a routerLink="/gestio">Anar a gestió</a>
        <button type="button" (click)="logout()">Tancar sessió</button>
      } @else {
        <form (ngSubmit)="login()">
          <label for="username">Usuari</label>
          <input id="username" name="username" [(ngModel)]="username" required autocomplete="username">
          <label for="password">Contrasenya</label>
          <input id="password" name="password" type="password" [(ngModel)]="password" required autocomplete="current-password">
          <button type="submit">Iniciar sessió</button>
        </form>
        @if (error()) {
          <p role="alert">{{ error() }}</p>
        }
      }
    </section>
  `,
  styles: [`
    section { padding: 1rem; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; }
    form { display: flex; flex-direction: column; gap: .6rem; max-width: 24rem; }
    input, button { padding: .5rem; font: inherit; }
    button { cursor: pointer; }
    [role="alert"] { color: #991b1b; }
  `]
})
export class LoginComponent {
  readonly auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  username = '';
  password = '';
  readonly error = signal('');

  login(): void {
    if (!this.auth.login(this.username, this.password)) {
      this.error.set('Usuari o contrasenya incorrectes.');
      return;
    }
    this.error.set('');
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    const destination = returnUrl?.startsWith('/') && !returnUrl.startsWith('//')
      ? returnUrl
      : '/gestio';
    void this.router.navigateByUrl(destination);
  }

  logout(): void {
    this.auth.logout();
    this.password = '';
  }
}
