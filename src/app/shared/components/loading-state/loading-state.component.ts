import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-state',
  standalone: true,
  template: `
    <div class="loading-state" role="status" aria-live="polite">
      <span class="loading-state__spinner"></span>
      <span>{{ label() }}</span>
    </div>
  `
})
export class LoadingStateComponent {
  readonly label = input('Loading...');
}
