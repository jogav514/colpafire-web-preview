import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';
import { APPLICATION_SECTORS, ApplicationSector } from '../../../data/applications.data';
import { AppIconComponent } from '../icon/icon.component';

type SectorFilter = 'Todos' | ApplicationSector['brands'];

@Component({
  selector: 'app-applications-grid',
  standalone: true,
  imports: [AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="sectors-section"
      [class.sectors-section--gradient]="variant() === 'gradient'"
    >
      <div class="site-container">
        <div class="sectors-header">
          <span class="sectors-eyebrow">Sectores de aplicación</span>
          <h2 class="sectors-title">{{ title() }}</h2>
          <p class="sectors-lead">{{ subtitle() }}</p>

          <div class="sectors-filters" role="tablist" aria-label="Filtrar sectores por tecnología">
            @for (filter of filters; track filter) {
              <button
                type="button"
                role="tab"
                class="sector-filter-btn"
                [class.sector-filter-btn--active]="activeFilter() === filter"
                [attr.aria-selected]="activeFilter() === filter"
                (click)="activeFilter.set(filter)"
              >
                {{ filter }}
              </button>
            }
          </div>
        </div>

        <div class="sectors-grid">
          @for (sector of filteredSectors(); track sector.title) {
            <article class="sector-card">
              <div class="sector-card__icon">
                <app-icon [name]="sector.icon" [size]="20" />
              </div>
              <div class="sector-card__body">
                <h3 class="sector-card__title">{{ sector.title }}</h3>
                <span class="sector-card__tag">{{ sector.brands }}</span>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .sectors-section {
        padding-block: var(--space-16);
        background-color: var(--surface-subtle);
      }

      .sectors-header {
        text-align: center;
        max-width: 46rem;
        margin: 0 auto var(--space-10);
      }

      .sectors-eyebrow {
        display: inline-block;
        font-size: var(--text-xs);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-brand-orange);
        margin-bottom: var(--space-2);
      }

      .sectors-title {
        font-family: var(--font-display);
        font-size: var(--text-3xl);
        font-weight: 800;
        color: var(--text-primary);

        @media (min-width: 768px) {
          font-size: var(--text-4xl);
        }
      }

      .sectors-lead {
        margin-top: var(--space-2);
        font-size: var(--text-sm);
        color: var(--text-body);
      }

      .sectors-filters {
        margin-top: var(--space-6);
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--space-2);
      }

      .sector-filter-btn {
        padding: 0.42rem 0.95rem;
        border-radius: var(--radius-full);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        font-size: var(--text-xs);
        font-weight: 600;
        color: var(--text-body);
        transition: all var(--transition-fast);

        &:hover {
          border-color: var(--color-brand-green);
          color: var(--color-brand-green-dark);
        }
      }

      .sector-filter-btn--active {
        background-color: var(--color-brand-green);
        border-color: var(--color-brand-green);
        color: var(--color-white);

        &:hover {
          color: var(--color-white);
        }
      }

      .sectors-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-4);

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 1024px) {
          grid-template-columns: repeat(3, 1fr);
        }

        @media (min-width: 1280px) {
          grid-template-columns: repeat(4, 1fr);
        }
      }

      .sector-card {
        display: flex;
        align-items: flex-start;
        gap: var(--space-3);
        padding: var(--space-4);
        border-radius: var(--radius-xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        transition: transform var(--transition-base), box-shadow var(--transition-base);

        &:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
        }
      }

      .sector-card__icon {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: var(--radius-lg);
        background: var(--gradient-brand-soft);
        color: var(--color-brand-green-dark);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .sector-card__title {
        font-size: var(--text-xs);
        font-weight: 700;
        line-height: 1.4;
        color: var(--text-primary);
      }

      .sector-card__tag {
        display: inline-block;
        margin-top: 0.25rem;
        font-size: 11px;
        font-weight: 600;
        color: var(--color-brand-green);
      }

      .sectors-section--gradient {
        background-color: var(--color-brand-green-darker);
        border-top: 3px solid var(--color-brand-gold);
        color: var(--color-white);

        .sectors-eyebrow {
          color: #fef08a;
        }

        .sectors-title,
        .sectors-lead {
          color: var(--color-white);
        }

        .sectors-lead {
          opacity: 0.92;
        }

        .sector-filter-btn {
          background-color: rgba(255, 255, 255, 0.16);
          border-color: rgba(255, 255, 255, 0.35);
          color: var(--color-white);

          &:hover {
            background-color: rgba(255, 255, 255, 0.28);
            color: var(--color-white);
          }
        }

        .sector-filter-btn--active {
          background-color: var(--color-white);
          border-color: var(--color-white);
          color: var(--color-brand-green-darker);

          &:hover {
            color: var(--color-brand-green-darker);
          }
        }

        .sector-card {
          background-color: rgba(255, 255, 255, 0.14);
          border-color: rgba(255, 255, 255, 0.26);
          backdrop-filter: blur(6px);

          &:hover {
            background-color: rgba(255, 255, 255, 0.22);
          }
        }

        .sector-card__icon {
          background: rgba(255, 255, 255, 0.2);
          color: var(--color-white);
        }

        .sector-card__title {
          color: var(--color-white);
        }

        .sector-card__tag {
          color: #fef3c7;
        }
      }
    `,
  ],
})
export class ApplicationsGridComponent {
  readonly title = input<string>('Industrias y entornos que protegemos');
  readonly subtitle = input<string>(
    'Cobertura integral con tecnologías F-500 EA y Bonpet adaptadas a cada entorno operativo.'
  );
  readonly variant = input<'light' | 'gradient'>('light');
  readonly defaultFilter = input<SectorFilter>('Todos');
  protected readonly filters: SectorFilter[] = ['Todos', 'F-500 EA + Bonpet', 'F-500 EA', 'Bonpet'];
  protected readonly activeFilter = linkedSignal<SectorFilter>(() => this.defaultFilter());

  protected readonly filteredSectors = computed(() => {
    const f = this.activeFilter();
    if (f === 'Todos') return APPLICATION_SECTORS;
    return APPLICATION_SECTORS.filter((s) => s.brands === f || (f !== 'F-500 EA + Bonpet' && s.brands === 'F-500 EA + Bonpet'));
  });
}
