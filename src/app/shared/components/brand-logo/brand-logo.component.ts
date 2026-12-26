import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SITE_CONFIG } from '../../../core/config/site.config';

@Component({
  selector: 'app-brand-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="brand-logo"
      [class.brand-logo--dark]="variant() === 'dark'"
      [class.brand-logo--mono-light]="variant() === 'mono-light'"
      [class.brand-logo--mono-dark]="variant() === 'mono-dark'"
    >
      <div class="brand-logo__wordmark" aria-label="COLPA — Fire Innovation & Green Tech">
        <span class="brand-logo__letters">C</span>
        <span class="sr-only">O</span>
        <!-- Símbolo oficial: hoja con llama integrada formando la letra O -->
        <svg
          class="brand-logo__symbol"
          viewBox="0 0 44 48"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="colpaLogoLeaf" x1="6" y1="42" x2="38" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#009966" />
              <stop offset="58%" stop-color="#45a854" />
              <stop offset="100%" stop-color="#D4AF37" />
            </linearGradient>
            <linearGradient id="colpaLogoFlame" x1="22" y1="36" x2="26" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F05700" />
              <stop offset="100%" stop-color="#D4AF37" />
            </linearGradient>
          </defs>
          <path
            class="brand-logo__leaf"
            d="M23 4C11.5 10.5 6 20.4 7.8 31.8C9.4 41.2 16 45 23.2 45C33.2 45 38.6 36.6 37.8 25.8C37.1 15.8 31.8 9 23 4Z"
            stroke="url(#colpaLogoLeaf)"
            stroke-width="4.2"
            stroke-linejoin="round"
          />
          <path
            class="brand-logo__flame"
            d="M23.5 15.5C25.2 20.1 29.8 23.4 29.8 29.1C29.8 33.4 26.6 36.6 22.6 36.6C18.6 36.6 15.4 33.4 15.4 29.1C15.4 26 17.2 23.6 19.5 21.8C19.3 23.8 20.4 25.2 21.8 25.7C21 22 21.7 18.5 23.5 15.5Z"
            fill="url(#colpaLogoFlame)"
          />
        </svg>
        <span class="brand-logo__letters">LPA</span>
      </div>
      @if (showTagline()) {
        <span class="brand-logo__subtitle">{{ brand.tagline }}</span>
      }
    </div>
  `,
  styles: [
    `
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      .brand-logo {
        display: inline-flex;
        flex-direction: column;
        align-items: flex-start;
        user-select: none;
        line-height: 1;
      }

      .brand-logo__wordmark {
        display: inline-flex;
        align-items: center;
        gap: 0.04em;
        font-family: var(--font-display);
        font-weight: 800;
        font-size: 1.7rem;
        letter-spacing: -0.02em;
        color: var(--color-brand-green-dark);
      }

      .brand-logo__letters {
        background: var(--gradient-brand);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .brand-logo__symbol {
        width: 1.05em;
        height: 1.15em;
        margin-inline: -0.04em;
        transform: translateY(-0.04em);
        transition: transform var(--transition-base);
      }

      .brand-logo:hover .brand-logo__symbol {
        transform: translateY(-0.08em) scale(1.04);
      }

      .brand-logo__subtitle {
        margin-top: 0.18rem;
        font-family: var(--font-body);
        font-size: 0.625rem;
        font-weight: 600;
        letter-spacing: 0.09em;
        color: var(--color-slate-600);
      }

      /* Versión 3: Color sobre fondo oscuro */
      .brand-logo--dark {
        .brand-logo__subtitle {
          color: var(--color-slate-300);
        }
      }

      /* Versión 2: Una tinta blanco sobre fondo oscuro */
      .brand-logo--mono-dark {
        .brand-logo__letters {
          background: none;
          color: var(--color-white);
        }

        .brand-logo__leaf {
          stroke: var(--color-white);
        }

        .brand-logo__flame {
          fill: var(--color-white);
        }

        .brand-logo__subtitle {
          color: rgba(255, 255, 255, 0.85);
        }
      }

      /* Versión 4: Una tinta negro sobre fondo claro */
      .brand-logo--mono-light {
        .brand-logo__letters {
          background: none;
          color: var(--color-brand-black);
        }

        .brand-logo__leaf {
          stroke: var(--color-brand-black);
        }

        .brand-logo__flame {
          fill: var(--color-brand-black);
        }

        .brand-logo__subtitle {
          color: var(--color-slate-700);
        }
      }
    `,
  ],
})
export class BrandLogoComponent {
  readonly variant = input<'light' | 'dark' | 'mono-light' | 'mono-dark'>('light');
  readonly showCountryBadge = input<boolean>(false);
  readonly showTagline = input<boolean>(true);
  protected readonly brand = SITE_CONFIG.brand;
}
