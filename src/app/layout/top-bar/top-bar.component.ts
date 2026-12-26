import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="top-bar">
      <div class="site-container top-bar__inner">
        <div class="top-bar__info">
          <a [href]="'tel:+' + config.contact.phoneRaw" class="top-bar__link">
            <app-icon name="phone" [size]="13" />
            <span>{{ config.contact.phoneDisplay }}</span>
          </a>
          <span class="top-bar__sep top-bar__email" aria-hidden="true">|</span>
          <a [href]="'mailto:' + config.contact.emailPrimary" class="top-bar__link top-bar__email">
            <app-icon name="mail" [size]="13" />
            <span>{{ config.contact.emailPrimary }}</span>
          </a>
        </div>

        <div class="top-bar__right">
          <span class="top-bar__badge">{{ config.brand.certBadge }}</span>
          <a
            [href]="config.contact.whatsappDefaultUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="top-bar__wa"
          >
            <app-icon name="whatsapp" [size]="13" />
            <span>WhatsApp Técnico</span>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .top-bar {
        background-color: var(--color-brand-green-darker);
        color: rgba(255, 255, 255, 0.9);
        font-size: 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .top-bar__inner {
        padding-block: 0.45rem;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
      }

      .top-bar__info,
      .top-bar__right {
        display: flex;
        align-items: center;
        gap: var(--space-3);
      }

      .top-bar__link {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        color: rgba(255, 255, 255, 0.92);
        transition: color var(--transition-fast);

        &:hover {
          color: var(--color-brand-gold);
        }
      }

      .top-bar__sep {
        color: rgba(255, 255, 255, 0.3);
      }

      .top-bar__email {
        display: none;

        @media (min-width: 540px) {
          display: inline-flex;
        }
      }

      .top-bar__badge {
        display: none;
        padding: 0.12rem 0.65rem;
        border-radius: var(--radius-full);
        background-color: rgba(255, 255, 255, 0.12);
        color: #fef3c7;
        font-size: 11px;
        font-weight: 600;

        @media (min-width: 768px) {
          display: inline-flex;
        }
      }

      .top-bar__wa {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        font-weight: 600;
        color: #a7f3d0;
        transition: color var(--transition-fast);

        &:hover {
          color: var(--color-white);
        }
      }
    `,
  ],
})
export class TopBarComponent {
  protected readonly config = SITE_CONFIG;
}
