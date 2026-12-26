import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="toast"
      [class.toast--visible]="toast.visible()"
      role="status"
      aria-live="polite"
    >
      <app-icon name="check" [size]="16" class="toast__icon" />
      <span>{{ toast.message() }}</span>
    </div>
  `,
  styles: [
    `
      .toast {
        position: fixed;
        top: var(--space-5);
        left: var(--space-4);
        right: var(--space-4);
        z-index: var(--z-toast);
        background-color: var(--color-slate-900);
        color: var(--color-white);
        padding: 0.75rem 1.25rem;
        border-radius: var(--radius-lg);
        border: 1px solid var(--color-slate-700);
        box-shadow: var(--shadow-xl);
        font-size: var(--text-xs);
        display: flex;
        align-items: center;
        gap: var(--space-2);
        opacity: 0;
        pointer-events: none;
        transform: translateY(-100px);
        transition: transform var(--transition-base), opacity var(--transition-base);

        @media (min-width: 640px) {
          left: auto;
          right: var(--space-6);
        }
      }

      .toast--visible {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0);
      }

      .toast__icon {
        color: #34d399;
      }
    `,
  ],
})
export class ToastComponent {
  protected readonly toast = inject(ToastService);
}
