import { Component, input } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  template: `
    <section class="error-state" role="alert">
      <h2>{{ title() }}</h2>
      <p>{{ message() }}</p>
    </section>
  `
})
export class ErrorStateComponent {
  readonly title = input('Something went wrong');
  readonly message = input('Please try again later.');
}
