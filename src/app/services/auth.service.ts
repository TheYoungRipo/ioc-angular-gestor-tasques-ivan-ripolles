import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUser = signal<string | null>(null);
  readonly user = this.currentUser.asReadonly();

  login(username: string, password: string): boolean {
    if (username === 'ioc' && password === 'angular22') {
      this.currentUser.set(username);
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
  }
}
