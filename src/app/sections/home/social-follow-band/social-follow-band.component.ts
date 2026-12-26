import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { AppIconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-social-follow-band',
  standalone: true,
  imports: [AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="social-band" aria-label="Redes sociales">
      <div class="site-container">
        <h3 class="social-band__title">SÍGUENOS</h3>
        <div class="social-band__links">
          <a
            [href]="config.social.facebook"
            target="_blank"
            rel="noopener noreferrer"
            class="social-band__btn social-band__btn--fb"
            aria-label="Seguir en Facebook"
            title="Facebook"
          >
            <app-icon name="facebook" [size]="16" />
          </a>
          <a
            [href]="config.social.instagram"
            target="_blank"
            rel="noopener noreferrer"
            class="social-band__btn social-band__btn--ig"
            aria-label="Seguir en Instagram"
            title="Instagram"
          >
            <app-icon name="instagram" [size]="16" />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .social-band {
        background-color: var(--color-white);
        padding-block: var(--space-12);
        text-align: center;
        border-top: 1px solid var(--color-slate-100);
      }

      .social-band__title {
        font-size: var(--text-xl);
        font-weight: 800;
        color: var(--color-slate-900);
        letter-spacing: 0.06em;
        margin-bottom: var(--space-5);
      }

      .social-band__links {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-3);
      }

      .social-band__btn {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: var(--radius-lg);
        background-color: var(--color-slate-900);
        color: var(--color-white);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-sm);
        transition: background-color var(--transition-fast), transform var(--transition-fast);

        &:hover {
          transform: scale(1.1);
        }
      }

      .social-band__btn--fb:hover {
        background-color: var(--color-info);
      }

      .social-band__btn--ig:hover {
        background-color: var(--color-pink);
      }
    `,
  ],
})
export class SocialFollowBandComponent {
  protected readonly config = SITE_CONFIG;
}
