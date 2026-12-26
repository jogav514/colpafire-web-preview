import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-title-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-banner">
      <div class="site-container page-banner__inner">
        @if (eyebrow()) {
          <span class="page-banner__eyebrow">{{ eyebrow() }}</span>
        }
        <h1 class="page-banner__title">{{ title() }}</h1>
        @if (subtitle()) {
          <p class="page-banner__subtitle">{{ subtitle() }}</p>
        }
      </div>
    </section>
  `,
  styles: [
    `
      .page-banner {
        position: relative;
        background: var(--gradient-hero-bg);
        border-bottom: 1px solid var(--border-default);
        padding-block: var(--space-12);
        overflow: hidden;

        &::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          background: var(--gradient-brand);
        }
      }

      .page-banner__inner {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
      }

      .page-banner__eyebrow {
        font-size: var(--text-xs);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-brand-orange);
      }

      .page-banner__title {
        font-family: var(--font-display);
        font-size: var(--text-3xl);
        font-weight: 800;
        color: var(--text-primary);
        letter-spacing: -0.02em;

        @media (min-width: 768px) {
          font-size: var(--text-4xl);
        }
      }

      .page-banner__subtitle {
        max-width: 44rem;
        font-size: var(--text-base);
        line-height: 1.65;
        color: var(--text-body);
      }

      @media (max-width: 767px) {
        .page-banner {
          padding-block: 2rem 1.85rem;
        }

        .page-banner__title {
          font-size: 1.68rem;
          line-height: 1.2;
        }

        .page-banner__subtitle {
          font-size: 0.92rem;
        }
      }
    `,
  ],
})
export class PageTitleBarComponent {
  readonly title = input.required<string>();
  readonly eyebrow = input<string>('');
  readonly subtitle = input<string>('');
}
