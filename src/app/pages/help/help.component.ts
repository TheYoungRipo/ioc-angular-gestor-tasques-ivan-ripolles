import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section>
      <h2>Ajuda</h2>
      <p>El Gestor de tasques permet cercar, consultar i gestionar les tasques diàries.</p>
      <p>Al catàleg pots cercar per text, filtrar per categoria i seleccionar una tasca per consultar-ne el detall.</p>
      <p>La secció de gestió requereix iniciar una sessió simulada.</p>
      <a routerLink="/tasques">Tornar al catàleg</a>
    </section>
  `,
  styles: ['section { padding: 1rem; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; }']
})
export class HelpComponent {}
