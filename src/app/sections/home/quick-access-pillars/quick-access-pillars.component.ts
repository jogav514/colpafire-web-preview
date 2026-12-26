import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SOLUTION_DOMAINS, VALUE_PILLARS } from '../../../data/home.data';
import { AppIconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-quick-access-pillars',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Bloque 1: Propuesta de valor asimétrica (Empresa primero) -->
    <section class="value-editorial">
      <div class="site-container value-editorial__grid">
        <div class="value-editorial__lead">
          <span class="section-eyebrow">Por qué elegir COLPA</span>
          <h2 class="section-heading">
            Más que equipos: criterio técnico y soluciones a la medida del riesgo
          </h2>
          <p class="section-lead">
            En COLPA acompañamos a organizaciones industriales, energéticas, comerciales y de infraestructura crítica desde el análisis de la necesidad hasta la selección, suministro y capacitación de la alternativa más efectiva y sostenible.
          </p>
          <blockquote class="value-quote">
            “Comprar equipos es solo el primer paso. Con COLPA, usted adquiere soluciones con respaldo técnico diseñadas para proteger vidas, asegurar sus activos y garantizar la continuidad de su operación.”
          </blockquote>
          <a routerLink="/nosotros" class="btn btn--pill btn--outline-brand">
            <span>Conocer nuestra filosofía</span>
            <app-icon name="arrow-right" [size]="15" />
          </a>
        </div>

        <div class="pillars-grid">
          @for (pillar of pillars; track pillar.title) {
            <article class="pillar-card">
              <div class="pillar-card__icon">
                <app-icon [name]="pillar.icon" [size]="20" />
              </div>
              <h3 class="pillar-card__title">{{ pillar.title }}</h3>
              <p class="pillar-card__desc">{{ pillar.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Bloque 2: Arquitectura de Soluciones (3 Dominios sobre superficie cálida) -->
    <section class="domains-section">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow section-eyebrow--orange">Arquitectura de soluciones</span>
          <h2 class="section-heading">Tres frentes de intervención especializada</h2>
          <p class="section-lead">
            Atendemos emergencias de fuego, mitigación ambiental y procesos industriales con tecnologías limpias de alto desempeño.
          </p>
        </div>

        <div class="domains-grid">
          @for (domain of domains; track domain.code; let idx = $index) {
            <article class="domain-card card-elevate">
              <div class="domain-card__media">
                <img [src]="domainPhotos[idx]" [alt]="domain.imageAlt" loading="lazy" />
                <div class="domain-card__media-overlay"></div>
                <span class="domain-card__code">{{ domain.code }}</span>
                <span class="domain-card__brand">{{ domain.brandsTag }}</span>
              </div>

              <div class="domain-card__body">
                <h3 class="domain-card__title">{{ domain.title }}</h3>
                <p class="domain-card__desc">{{ domain.description }}</p>

                <ul class="domain-card__list">
                  @for (bullet of domain.bullets; track bullet) {
                    <li>
                      <app-icon name="check" [size]="14" class="domain-card__check" />
                      <span>{{ bullet }}</span>
                    </li>
                  }
                </ul>

                <a [routerLink]="domain.route" class="domain-card__link">
                  <span>Explorar esta solución</span>
                  <app-icon name="arrow-right" [size]="14" />
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .value-editorial {
        padding-block: var(--space-16);
        background-color: var(--color-white);
      }

      .value-editorial__grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-10);
        align-items: start;

        @media (min-width: 1024px) {
          grid-template-columns: 0.95fr 1.05fr;
          gap: var(--space-12);
        }
      }

      .value-editorial__lead {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--space-4);
      }

      .value-quote {
        padding: var(--space-4) var(--space-5);
        border-left: 3.5px solid var(--color-brand-green);
        background-color: var(--color-brand-green-soft);
        border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
        font-size: var(--text-xs);
        font-weight: 600;
        line-height: 1.7;
        color: var(--color-brand-green-darker);
      }

      .pillars-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-4);

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .pillar-card {
        padding: var(--space-6);
        border-radius: var(--radius-xl);
        background-color: var(--surface-subtle);
        border: 1px solid var(--border-default);
        border-top: 3px solid var(--color-brand-green);
      }

      .pillar-card__icon {
        width: 2.75rem;
        height: 2.75rem;
        border-radius: var(--radius-lg);
        background: var(--gradient-brand);
        color: var(--color-white);
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: var(--space-4);
      }

      .pillar-card__title {
        font-family: var(--font-display);
        font-size: var(--text-base);
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: var(--space-2);
      }

      .pillar-card__desc {
        font-size: var(--text-xs);
        line-height: 1.65;
        color: var(--text-body);
      }

      .domains-section {
        padding-block: var(--space-16);
        background-color: var(--surface-warm);
        border-top: 1px solid var(--border-default);
        border-bottom: 1px solid var(--border-default);
      }

      .domains-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-6);

        @media (min-width: 1024px) {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .domain-card {
        background-color: var(--color-white);
        border-radius: var(--radius-2xl);
        border: 1px solid var(--border-default);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .domain-card__media {
        position: relative;
        height: 13.5rem;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
      }

      .domain-card:hover .domain-card__media img {
        transform: scale(1.04);
      }

      .domain-card__media-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(8, 36, 27, 0.78) 0%, rgba(8, 36, 27, 0.1) 55%);
      }

      .domain-card__code {
        position: absolute;
        top: var(--space-3);
        left: var(--space-3);
        padding: 0.25rem 0.65rem;
        border-radius: var(--radius-full);
        background-color: rgba(8, 36, 27, 0.85);
        color: var(--color-brand-gold);
        font-family: var(--font-display);
        font-size: var(--text-xs);
        font-weight: 800;
      }

      .domain-card__brand {
        position: absolute;
        left: var(--space-4);
        bottom: var(--space-3);
        font-size: 11.5px;
        font-weight: 700;
        color: var(--color-white);
        letter-spacing: 0.03em;
      }

      .domain-card__body {
        padding: var(--space-6);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex: 1;
      }

      .domain-card__title {
        font-family: var(--font-display);
        font-size: var(--text-xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .domain-card__desc {
        margin-top: var(--space-2);
        font-size: var(--text-xs);
        line-height: 1.65;
        color: var(--text-body);
      }

      .domain-card__list {
        margin-top: var(--space-4);
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
        font-size: var(--text-xs);
        color: var(--text-body);

        li {
          display: flex;
          align-items: flex-start;
          gap: 0.45rem;
        }
      }

      .domain-card__check {
        color: var(--color-brand-green);
        margin-top: 2px;
      }

      .domain-card__link {
        margin-top: auto;
        padding-top: var(--space-5);
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        font-size: var(--text-xs);
        font-weight: 700;
        color: var(--color-brand-green-dark);

        &:hover {
          color: var(--color-brand-orange);
        }
      }
    `,
  ],
})
export class QuickAccessPillarsComponent {
  protected readonly pillars = VALUE_PILLARS;
  protected readonly domains = SOLUTION_DOMAINS;
  protected readonly domainPhotos = [
    'assets/images/editorial/solucion-incendios.jpg',
    'assets/images/editorial/solucion-ambiental.jpg',
    'assets/images/editorial/solucion-industrial.jpg',
  ];
}
