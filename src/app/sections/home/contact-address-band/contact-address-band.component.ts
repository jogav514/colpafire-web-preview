import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { AppIconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-contact-address-band',
  standalone: true,
  imports: [AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="address-band" aria-label="Información de sede y contacto">
      <div class="site-container-mid address-band__grid">
        <div class="address-band__item">
          <div class="address-band__icon">
            <app-icon name="map-pin" [size]="20" />
          </div>
          <h4>Dirección</h4>
          <p>
            <a [href]="config.contact.mapExternalUrl" target="_blank" rel="noopener noreferrer" class="address-band__mail">
              {{ config.contact.address }}
            </a>
          </p>
        </div>

        <div class="address-band__item">
          <div class="address-band__icon">
            <app-icon name="building" [size]="20" />
          </div>
          <h4>{{ config.brand.legalName }}</h4>
          <p>NIT {{ config.brand.nit }}</p>
        </div>

        <div class="address-band__item">
          <div class="address-band__icon">
            <app-icon name="message" [size]="20" />
          </div>
          <h4>Contáctenos</h4>
          <p>
            <a [href]="'tel:' + config.contact.phoneDisplay.replaceAll(' ', '')" class="address-band__tel">
              Cel: {{ config.contact.phoneDisplay }}
            </a>
            <span class="address-band__sep" aria-hidden="true"> • </span>
            <a [href]="'mailto:' + config.contact.emailPrimary" class="address-band__mail">
              {{ config.contact.emailPrimary }}
            </a>
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .address-band {
        background-color: var(--surface-forest);
        color: var(--color-white);
        padding-block: var(--space-10);
        border-top: 1px solid rgba(255, 255, 255, 0.12);
      }

      .address-band__grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-8);
        text-align: center;

        @media (min-width: 768px) {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .address-band__item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-2);

        h4 {
          font-size: var(--text-sm);
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        p {
          font-size: var(--text-xs);
          color: var(--color-slate-400);
        }
      }

      .address-band__icon {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: var(--radius-full);
        background-color: rgba(255, 255, 255, 0.1);
        color: var(--color-white);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .address-band__tel,
      .address-band__mail {
        color: var(--color-brand-gold);
        font-weight: 700;

        &:hover {
          text-decoration: underline;
        }
      }
    `,
  ],
})
export class ContactAddressBandComponent {
  protected readonly config = SITE_CONFIG;
}
