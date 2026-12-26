import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MAIN_NAV_ITEMS, SITE_CONFIG } from '../../core/config/site.config';
import { BrandLogoComponent } from '../../shared/components/brand-logo/brand-logo.component';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, BrandLogoComponent, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="site-header">
      <div class="site-container site-header__inner">
        <a routerLink="/" (click)="closeMobileMenu()" aria-label="Ir al inicio de COLPA Fire Innovation">
          <app-brand-logo variant="light" />
        </a>

        <nav class="desktop-nav" aria-label="Navegación principal">
          @for (item of navItems; track item.route) {
            <a
              [routerLink]="item.route"
              routerLinkActive="desktop-nav__link--active"
              [routerLinkActiveOptions]="{ exact: !!item.exact }"
              class="desktop-nav__link"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="site-header__actions">
          <a routerLink="/contacto" class="btn btn--sm btn--gold site-header__cta">
            <span>Cotizar ahora</span>
            <app-icon name="arrow-right" [size]="14" />
          </a>

          <button
            type="button"
            class="hamburger-btn"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-controls="mobile-nav-drawer"
            [attr.aria-label]="mobileMenuOpen() ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'"
            (click)="toggleMobileMenu()"
          >
            <app-icon [name]="mobileMenuOpen() ? 'close' : 'menu'" [size]="22" />
          </button>
        </div>
      </div>

      @if (mobileMenuOpen()) {
        <div id="mobile-nav-drawer" class="mobile-drawer">
          <div class="site-container mobile-drawer__inner">
            <nav class="mobile-drawer__grid" aria-label="Navegación móvil">
              @for (item of navItems; track item.route) {
                <a
                  [routerLink]="item.route"
                  routerLinkActive="mobile-drawer__link--active"
                  [routerLinkActiveOptions]="{ exact: !!item.exact }"
                  (click)="closeMobileMenu()"
                  class="mobile-drawer__link"
                >
                  <span>{{ item.mobileLabel || item.label }}</span>
                  <app-icon name="chevron-right" [size]="16" />
                </a>
              }
            </nav>

            <div class="mobile-drawer__footer">
              <a
                [href]="config.contact.whatsappAdvisoryUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--sm btn--whatsapp"
              >
                <app-icon name="whatsapp" [size]="15" />
                <span>WhatsApp: {{ config.contact.phoneDisplay }}</span>
              </a>
              <span class="mobile-drawer__address">{{ config.contact.addressShort }}</span>
            </div>
          </div>
        </div>
      }
    </header>
  `,
  styles: [
    `
      .site-header {
        position: sticky;
        top: 0;
        z-index: var(--z-header);
        background-color: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(18px);
        border-bottom: 1px solid var(--border-default);
        box-shadow: 0 4px 20px -6px rgba(20, 20, 20, 0.05);
      }

      .site-header__inner {
        padding-block: 0.7rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-4);
      }

      .desktop-nav {
        display: none;
        align-items: center;
        gap: 0.25rem;
        white-space: nowrap;

        @media (min-width: 1024px) {
          display: flex;
        }
      }

      .desktop-nav__link {
        padding: 0.48rem 0.9rem;
        border-radius: var(--radius-full);
        font-size: 13.5px;
        font-weight: 500;
        color: var(--text-body);
        transition: all var(--transition-fast);

        &:hover {
          color: var(--color-brand-green-dark);
          background-color: var(--color-brand-green-soft);
        }
      }

      .desktop-nav__link--active {
        color: var(--color-brand-green-dark);
        background-color: var(--color-brand-green-soft);
        font-weight: 700;
      }

      .site-header__actions {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        flex-shrink: 0;
      }

      .site-header__cta {
        display: none;

        @media (min-width: 640px) {
          display: inline-flex;
        }
      }

      .hamburger-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: var(--space-2);
        border-radius: var(--radius-lg);
        background-color: var(--surface-subtle);
        color: var(--text-primary);
        border: 1px solid var(--border-default);
        transition: background-color var(--transition-fast);

        &:hover {
          background-color: var(--color-brand-green-soft);
          color: var(--color-brand-green-dark);
        }

        @media (min-width: 1024px) {
          display: none;
        }
      }

      .mobile-drawer {
        border-top: 1px solid var(--border-default);
        background-color: var(--color-white);
        padding-block: var(--space-4);
        box-shadow: var(--shadow-xl);

        @media (min-width: 1024px) {
          display: none;
        }
      }

      .mobile-drawer__inner {
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
      }

      .mobile-drawer__grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-2);

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .mobile-drawer__link {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.75rem 1rem;
        border-radius: var(--radius-lg);
        font-size: var(--text-xs);
        font-weight: 500;
        color: var(--text-body);
        border: 1px solid transparent;
        transition: all var(--transition-fast);

        &:hover {
          background-color: var(--surface-subtle);
          border-color: var(--border-default);
        }
      }

      .mobile-drawer__link--active {
        font-weight: 700;
        color: var(--color-brand-green-dark);
        background-color: var(--color-brand-green-soft);
        border-color: var(--color-brand-green-border);
      }

      .mobile-drawer__footer {
        padding-top: var(--space-3);
        border-top: 1px solid var(--border-default);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-2);
      }

      .mobile-drawer__address {
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
    `,
  ],
})
export class HeaderComponent {
  protected readonly navItems = MAIN_NAV_ITEMS;
  protected readonly config = SITE_CONFIG;
  protected readonly mobileMenuOpen = signal(false);

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
