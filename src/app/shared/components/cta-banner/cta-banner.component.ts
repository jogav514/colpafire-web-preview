import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { AppIconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cta-banner">
      <div class="site-container cta-banner__inner">
        <div class="cta-banner__copy">
          <h2 class="cta-banner__title">{{ title() }}</h2>
          @if (description()) {
            <p class="cta-banner__desc">{{ description() }}</p>
          }
        </div>
        <div class="cta-banner__actions">
          <a routerLink="/contacto" class="btn btn--pill btn--cta-white">
            <span>{{ buttonLabel() }}</span>
            <app-icon name="arrow-right" [size]="15" />
          </a>
          <a
            [href]="config.contact.whatsappAdvisoryUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--pill btn--outline-white"
          >
            <app-icon name="whatsapp" [size]="16" />
            <span>Hablar por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .cta-banner {
        background-color: var(--color-brand-green-darker);
        border-top: 3px solid var(--color-brand-gold);
        color: var(--color-white);
        padding-block: var(--space-14);
      }

      .cta-banner__inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: var(--space-6);
      }

      .cta-banner__copy {
        max-width: 44rem;
      }

      .cta-banner__title {
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 800;
        color: var(--color-white);
        letter-spacing: -0.015em;

        @media (min-width: 768px) {
          font-size: var(--text-4xl);
        }
      }

      .cta-banner__desc {
        margin-top: var(--space-3);
        font-size: var(--text-base);
        line-height: 1.65;
        color: rgba(255, 255, 255, 0.94);
      }

      .cta-banner__actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--space-3);
      }

      .btn--cta-white {
        background-color: var(--color-white);
        color: var(--color-brand-green-darker);
        font-weight: 700;
        box-shadow: var(--shadow-md);

        &:hover {
          background-color: #f8faf9;
          transform: translateY(-1px);
        }
      }
    `,
  ],
})
export class CtaBannerComponent {
  readonly title = input<string>('¿Necesita proteger su operación con tecnología sostenible?');
  readonly description = input<string>(
    'Nuestro equipo técnico le ayuda a estructurar la configuración óptima con F-500 EA y Bonpet según su riesgo.'
  );
  readonly buttonLabel = input<string>('Solicitar asesoría');
  protected readonly config = SITE_CONFIG;
}
