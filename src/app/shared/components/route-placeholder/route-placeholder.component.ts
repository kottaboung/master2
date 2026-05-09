import { Component, input } from '@angular/core';

@Component({
  selector: 'app-route-placeholder',
  standalone: true,
  template: `
    <section class="route-placeholder">
      <h2>{{ title() }}</h2>
      <p>{{ description() }}</p>
    </section>
  `
})
export class RoutePlaceholderComponent {
  readonly title = input('Feature placeholder');
  readonly description = input('This route exists for core architecture wiring only.');
}
