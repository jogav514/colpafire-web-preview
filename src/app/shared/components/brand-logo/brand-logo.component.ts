import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="brand-logo" [class.brand-logo--compact]="compact()">
      <img
        [src]="logoSrc()"
        alt="COLPA — Fire Innovation & Green Tech"
        class="brand-logo__img"
        width="160"
        height="50"
        decoding="async"
      />
      <span class="sr-only">COLPA</span>
    </span>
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
        align-items: center;
        flex-shrink: 0;
        user-select: none;
        line-height: 0;
      }

      .brand-logo__img {
        display: block;
        width: 152px;
        height: auto;
        max-height: 48px;
        object-fit: contain;
        transition: opacity var(--transition-fast);

        @media (min-width: 1200px) {
          width: 164px;
          max-height: 52px;
        }
      }

      .brand-logo--compact .brand-logo__img {
        width: 136px;
        max-height: 42px;
      }

      .brand-logo:hover .brand-logo__img {
        opacity: 0.92;
      }
    `,
  ],
})
export class BrandLogoComponent {
  readonly variant = input<'light' | 'dark' | 'mono-light'>('light');
  readonly compact = input<boolean>(false);

  protected readonly logoSrc = computed(() => {
    switch (this.variant()) {
      case 'dark':
        return 'assets/images/brand/colpa-logo-white.png';
      case 'mono-light':
        return 'assets/images/brand/colpa-logo-black.png';
      default:
        return 'assets/images/brand/colpa-logo-color.png';
    }
  });
}
