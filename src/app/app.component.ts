import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private router = inject(Router);
  readonly appName = 'Gestor de tasques';
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(event => event.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  readonly segments = computed(() => this.url().split(/[?#]/)[0].split('/').filter(Boolean));
  readonly currentPage = computed(() => {
    const [section, id] = this.segments();
    if (section === 'tasques' && id) return 'Detall de la tasca';
    if (section === 'login') return 'Accés';
    if (section === 'gestio') return 'Gestió';
    if (section === 'ajuda') return 'Ajuda';
    return 'Tasques';
  });
}
