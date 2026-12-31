import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MAIN_NAV_ITEMS, SITE_CONFIG } from '../../core/config/site.config';
import { BrandLogoComponent } from '../../shared/components/brand-logo/brand-logo.component';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, BrandLogoComponent, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="site-footer">
      <div class="site-footer__accent-bar" aria-hidden="true"></div>
      <div class="site-container site-footer__grid">
        <div class="site-footer__col site-footer__brand">
          <a routerLink="/" aria-label="Ir al inicio de COLPA">
            <app-brand-logo variant="light" />
          </a>
          <p class="site-footer__desc">{{ config.brand.description }}</p>
          <p class="site-footer__nit">NIT: {{ config.brand.nit }}</p>
        </div>

        <div class="site-footer__col">
          <h3 class="site-footer__heading">Enlaces rápidos</h3>
          <ul class="site-footer__list">
            @for (item of navItems; track item.route) {
              <li>
                <a [routerLink]="item.route" class="site-footer__link">{{ item.label }}</a>
              </li>
            }
          </ul>
        </div>

        <div class="site-footer__col">
          <h3 class="site-footer__heading">Soluciones y portafolio</h3>
          <ul class="site-footer__list">
            @for (sol of config.footerSolutions; track sol.label) {
              <li>
                <a [routerLink]="sol.route" class="site-footer__link">{{ sol.label }}</a>
              </li>
            }
          </ul>
        </div>

        <div class="site-footer__col">
          <h3 class="site-footer__heading">Contacto</h3>
          <ul class="site-footer__contact">
            <li>
              <app-icon name="phone" [size]="15" class="site-footer__icon" />
              <a [href]="'tel:+' + config.contact.phoneRaw">{{ config.contact.phoneDisplay }}</a>
            </li>
            <li>
              <app-icon name="mail" [size]="15" class="site-footer__icon" />
              <a [href]="'mailto:' + config.contact.emailPrimary">{{ config.contact.emailPrimary }}</a>
            </li>
            <li>
              <app-icon name="map-pin" [size]="15" class="site-footer__icon" />
              <a [href]="config.contact.mapExternalUrl" target="_blank" rel="noopener noreferrer">
                {{ config.contact.address }}
              </a>
            </li>
          </ul>

          <div class="site-footer__social">
            <a
              [href]="config.social.facebook"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook COLPA"
              class="social-pill"
            >
              <app-icon name="facebook" [size]="15" />
            </a>
            <a
              [href]="config.social.instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram COLPA"
              class="social-pill"
            >
              <app-icon name="instagram" [size]="15" />
            </a>
            <a
              [href]="config.contact.whatsappDirectUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp COLPA"
              class="social-pill social-pill--wa"
            >
              <app-icon name="whatsapp" [size]="15" />
            </a>
          </div>
        </div>
      </div>

      <div class="site-footer__bottom">
        <div class="site-container site-footer__bottom-inner">
          <p>
            Todos los derechos reservados {{ config.brand.legalName }} © {{ currentYear }} · {{ config.brand.copyrightLocation }}
          </p>
          <div class="site-footer__meta">
            <a routerLink="/politica-de-datos" class="site-footer__legal-link">
              Política de tratamiento de datos (Ley 1581)
            </a>
            <span aria-hidden="true">·</span>
            <span class="site-footer__schedule">{{ config.contact.schedule }}</span>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .site-footer {
        background-color: var(--surface-subtle);
        border-top: 1px solid var(--border-default);
        color: var(--text-body);
      }

      .site-footer__accent-bar {
        height: 4px;
        background: var(--gradient-brand);
      }

      .site-footer__grid {
        padding-block: var(--space-14) var(--space-10);
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-8);

        @media (min-width: 768px) {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 1024px) {
          grid-template-columns: 1.5fr 0.9fr 1.15fr 1.2fr;
        }
      }

      .site-footer__desc {
        margin-top: var(--space-4);
        font-size: var(--text-xs);
        line-height: 1.75;
        color: var(--text-body);
      }

      .site-footer__nit {
        margin-top: var(--space-3);
        font-size: 11px;
        font-weight: 600;
        color: var(--text-muted);
      }

      .site-footer__heading {
        font-family: var(--font-display);
        font-size: var(--text-sm);
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: var(--space-4);
      }

      .site-footer__list {
        display: flex;
        flex-direction: column;
        gap: 0.55rem;
        font-size: var(--text-xs);
      }

      .site-footer__link {
        color: var(--text-body);
        transition: color var(--transition-fast);

        &:hover {
          color: var(--color-brand-green);
        }
      }

      .site-footer__contact {
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
        font-size: var(--text-xs);

        li {
          display: flex;
          align-items: flex-start;
          gap: 0.55rem;
        }

        a:hover {
          color: var(--color-brand-green);
        }
      }

      .site-footer__icon {
        color: var(--color-brand-green);
        margin-top: 1px;
      }

      .site-footer__social {
        margin-top: var(--space-5);
        display: flex;
        align-items: center;
        gap: var(--space-2);
      }

      .social-pill {
        width: 2.15rem;
        height: 2.15rem;
        border-radius: var(--radius-full);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        color: var(--text-primary);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: all var(--transition-fast);

        &:hover {
          background-color: var(--color-brand-green);
          border-color: var(--color-brand-green);
          color: var(--color-white);
        }
      }

      .social-pill--wa:hover {
        background-color: var(--color-whatsapp);
        border-color: var(--color-whatsapp);
      }

      .site-footer__bottom {
        border-top: 1px solid var(--border-default);
        background-color: var(--color-white);
      }

      .site-footer__bottom-inner {
        padding-block: var(--space-4);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-2);
        font-size: 11.5px;
        color: var(--text-muted);

        @media (max-width: 767px) {
          padding-bottom: 4.5rem;
        }
      }

      .site-footer__schedule {
        font-weight: 500;
      }

      .site-footer__meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2);
      }

      .site-footer__legal-link {
        color: var(--color-brand-green-darker);
        font-weight: 600;

        &:hover {
          text-decoration: underline;
        }
      }
    `,
  ],
})
export class FooterComponent {
  protected readonly config = SITE_CONFIG;
  protected readonly navItems = MAIN_NAV_ITEMS;
  protected readonly currentYear = new Date().getFullYear();
}
