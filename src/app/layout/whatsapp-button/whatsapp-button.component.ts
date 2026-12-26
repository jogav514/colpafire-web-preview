import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wa-float">
      <a
        [href]="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="wa-float__btn"
        aria-label="Contactar por WhatsApp"
      >
        <app-icon name="whatsapp" [size]="20" />
        <span class="wa-float__label">¿Necesitas Ayuda?</span>
      </a>
    </div>
  `,
  styles: [
    `
      .wa-float {
        position: fixed;
        right: 0.75rem;
        bottom: 0.75rem;
        z-index: var(--z-floating);

        @media (min-width: 640px) {
          right: var(--space-6);
          bottom: var(--space-6);
        }
      }

      .wa-float__btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.625rem;
        background-color: var(--color-whatsapp);
        color: var(--color-white);
        font-size: var(--text-sm);
        font-weight: 600;
        width: 2.85rem;
        height: 2.85rem;
        padding: 0;
        border-radius: var(--radius-full);
        box-shadow: var(--shadow-lg);
        transition: transform var(--transition-fast), background-color var(--transition-fast), box-shadow var(--transition-fast);

        @media (min-width: 640px) {
          width: auto;
          height: auto;
          padding: 0.75rem 1.125rem;
        }

        &:hover {
          background-color: var(--color-whatsapp-dark);
          transform: scale(1.05);
          box-shadow: var(--shadow-xl);
        }

        &:active {
          transform: scale(0.95);
        }
      }

      .wa-float__label {
        display: none;

        @media (min-width: 640px) {
          display: inline;
        }
      }
    `,
  ],
})
export class WhatsappButtonComponent {
  protected readonly whatsappUrl = SITE_CONFIG.contact.whatsappDefaultUrl;
}
