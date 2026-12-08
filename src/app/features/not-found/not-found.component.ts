import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'kh-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="layout-width page">
      <section class="empty-state">
        <i class="pi pi-map-marker empty-icon" aria-hidden="true"></i>
        <h1>Page not found</h1>
        <p>This address isn’t part of KhanaHub.</p>
        <a routerLink="/" class="primary-button">Return home</a>
      </section>
    </div>
  `
})
export class NotFoundComponent {}
