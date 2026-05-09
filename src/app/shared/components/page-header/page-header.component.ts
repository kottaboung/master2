import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  template: `
    <header class="page-header">
      <h1>{{ title() }}</h1>
      <p>{{ subtitle() }}</p>
    </header>
  `
})
export class PageHeaderComponent {
  readonly title = input('');
  readonly subtitle = input('');
}
