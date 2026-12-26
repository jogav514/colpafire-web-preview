import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { FAQ_CATEGORIES, FAQ_ITEMS, FaqCategory } from '../../../data/faq.data';
import { AppIconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="faq-section">
      <div class="site-container faq-layout">
        <!-- Barra de búsqueda y filtros por categoría -->
        <div class="faq-controls">
          <div class="faq-search">
            <label for="faq-search-input" class="sr-only">Buscar pregunta técnica</label>
            <input
              id="faq-search-input"
              type="search"
              class="form-control form-control--white"
              placeholder="Buscar por tema (ej. litio, dosificación, 1.000 V, espuma, NFPA)..."
              [value]="searchQuery()"
              (input)="onSearch($event)"
            />
          </div>

          <div class="faq-pills" role="tablist" aria-label="Filtrar preguntas por categoría">
            @for (cat of categories; track cat) {
              <button
                type="button"
                role="tab"
                class="faq-pill"
                [class.faq-pill--active]="selectedCategory() === cat"
                [attr.aria-selected]="selectedCategory() === cat"
                (click)="selectedCategory.set(cat)"
              >
                {{ cat }}
              </button>
            }
          </div>
        </div>

        <!-- Lista de acordeones -->
        <div class="faq-list">
          @for (item of filteredItems(); track item.id; let idx = $index) {
            <details class="faq-item" [attr.open]="idx === 0 ? '' : null">
              <summary class="faq-item__summary">
                <div class="faq-item__title">
                  <span class="faq-item__cat">{{ item.category }}</span>
                  <span>{{ item.question }}</span>
                </div>
                <app-icon name="chevron-down" [size]="18" class="faq-item__chevron" />
              </summary>
              <div class="faq-item__body">
                <p>{{ item.answer }}</p>
                @if (item.relatedRoute && item.relatedLabel) {
                  <a [routerLink]="item.relatedRoute" class="faq-item__link">
                    <span>{{ item.relatedLabel }}</span>
                    <app-icon name="arrow-right" [size]="13" />
                  </a>
                }
              </div>
            </details>
          } @empty {
            <div class="faq-empty">
              <p>No encontramos resultados para “{{ searchQuery() }}”. Pruebe con otro término o consulte directamente con nuestro equipo técnico.</p>
              <a routerLink="/contacto" class="btn btn--sm btn--primary">Consultar a ingeniería</a>
            </div>
          }
        </div>

        <!-- Recursos técnicos descargables -->
        <div class="faq-resources card-brand-outline">
          <div>
            <span class="section-eyebrow">Documentación de respaldo</span>
            <h3 class="faq-resources__title">Fichas técnicas y certificaciones oficiales</h3>
            <p class="faq-resources__desc">Acceda a la documentación técnica vigente de F-500 EA y Bonpet o solicite una recomendación específica para su operación.</p>
          </div>
          <div class="faq-resources__actions">
            <a [href]="config.resources.downloadsDrive" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--primary">
              <app-icon name="download" [size]="14" />
              <span>Fichas técnicas</span>
            </a>
            <a [href]="config.resources.certificationsDrive" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--outline-brand">
              <app-icon name="award" [size]="14" />
              <span>Certificaciones</span>
            </a>
          </div>
        </div>
      </div>
    </section>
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

      .faq-section {
        padding-block: var(--space-14);
        background-color: var(--surface-subtle);
      }

      .faq-layout {
        max-width: var(--container-narrow);
        display: flex;
        flex-direction: column;
        gap: var(--space-6);
      }

      .faq-controls {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .faq-pills {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }

      .faq-pill {
        padding: 0.45rem 1rem;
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

      .faq-pill--active {
        background-color: var(--color-brand-green);
        border-color: var(--color-brand-green);
        color: var(--color-white);

        &:hover {
          color: var(--color-white);
        }
      }

      .faq-list {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .faq-item {
        border-radius: var(--radius-xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        box-shadow: var(--shadow-sm);
        overflow: hidden;

        &[open] {
          border-color: var(--color-brand-green-border);

          .faq-item__chevron {
            transform: rotate(180deg);
            color: var(--color-brand-green);
          }
        }
      }

      .faq-item__summary {
        list-style: none;
        cursor: pointer;
        padding: var(--space-5) var(--space-6);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-4);
        font-family: var(--font-display);
        font-size: var(--text-base);
        font-weight: 700;
        color: var(--text-primary);

        &::-webkit-details-marker {
          display: none;
        }
      }

      .faq-item__title {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2);
      }

      .faq-item__cat {
        padding: 0.18rem 0.6rem;
        border-radius: var(--radius-full);
        background-color: var(--color-brand-green-soft);
        color: var(--color-brand-green-dark);
        font-size: 10.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }

      .faq-item__chevron {
        color: var(--text-muted);
        transition: transform var(--transition-fast), color var(--transition-fast);
      }

      .faq-item__body {
        padding: 0 var(--space-6) var(--space-5);
        font-size: var(--text-sm);
        line-height: 1.75;
        color: var(--text-body);
      }

      .faq-item__link {
        margin-top: var(--space-3);
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        font-size: var(--text-xs);
        font-weight: 700;
        color: var(--color-brand-green-dark);

        &:hover {
          color: var(--color-brand-orange);
        }
      }

      .faq-empty {
        padding: var(--space-8);
        border-radius: var(--radius-xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-4);
        font-size: var(--text-sm);
        color: var(--text-body);
      }

      .faq-resources {
        padding: var(--space-6);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-5);
      }

      .faq-resources__title {
        margin-top: 4px;
        font-family: var(--font-display);
        font-size: var(--text-lg);
        font-weight: 800;
        color: var(--text-primary);
      }

      .faq-resources__desc {
        margin-top: 4px;
        max-width: 34rem;
        font-size: var(--text-xs);
        color: var(--text-body);
      }

      .faq-resources__actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }
    `,
  ],
})
export class FaqAccordionComponent {
  protected readonly categories = FAQ_CATEGORIES;
  protected readonly config = SITE_CONFIG;
  protected readonly selectedCategory = signal<FaqCategory>('Todas');
  protected readonly searchQuery = signal('');

  protected readonly filteredItems = computed(() => {
    const cat = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = cat === 'Todas' || item.category === cat;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  });

  protected onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
  }
}
