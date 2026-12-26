import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BONPET_DATA } from '../../data/bonpet.data';
import { ApplicationsGridComponent } from '../../shared/components/applications-grid/applications-grid.component';
import { CtaBannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-bonpet-page',
  standalone: true,
  imports: [RouterLink, ApplicationsGridComponent, CtaBannerComponent, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Banner arquitectónico europeo alineado estrictamente a .site-container -->
    <section class="bonpet-hero hero-responsive" style="--hero-mobile-pos: 76% 32%; --hero-fade-bg: #111614">
      <img
        src="assets/images/editorial/hero-bonpet-localized.jpg"
        alt="Cocina industrial moderna protegida con dispositivo autónomo de extinción localizada"
        class="bonpet-hero__bg hero-responsive__bg"
        loading="eager"
      />
      <div class="bonpet-hero__overlay hero-responsive__overlay" aria-hidden="true"></div>

      <div class="site-container bonpet-hero__inner hero-responsive__body">
        <div class="bonpet-hero__content">
          <div class="bonpet-hero__brand-row">
            <div class="bonpet-logo-pill">
              <img src="assets/images/brand/logo-bonpet.png" alt="Logo oficial Bonpet Systems" />
            </div>
            <span class="bonpet-hero__eyebrow">{{ data.eyebrow }}</span>
          </div>

          <h1 class="bonpet-hero__title hero-responsive__title">Protección localizada autónoma 24/7 sin falsas alarmas</h1>
          <p class="bonpet-hero__sub hero-responsive__sub">{{ data.intro }}</p>

          <div class="bonpet-hero__badges">
            @for (badge of data.badges; track badge) {
              <span class="bonpet-pill">{{ badge }}</span>
            }
          </div>

          <div class="bonpet-hero__actions hero-responsive__actions">
            <a routerLink="/contacto" class="btn btn--pill btn--orange">
              <span>Cotizar protección Bonpet</span>
              <app-icon name="arrow-right" [size]="15" />
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Composición asimétrica: cómo funciona Bonpet en 3 pasos -->
    <section class="bonpet-how">
      <div class="site-container bonpet-how__grid">
        <div class="bonpet-how__steps">
          <span class="section-eyebrow section-eyebrow--orange">Respuesta inicial inmediata</span>
          <h2 class="section-heading">Cómo protege Bonpet sus activos críticos</h2>
          <p class="section-lead">
            Solución limpia que combina activación autónoma sin energía eléctrica y acción manual instantánea, diseñada para evitar daños colaterales en tableros, cocinas y cuartos técnicos.
          </p>
        </div>

        <div class="steps-list">
          <div class="step-item">
            <span class="step-num">01</span>
            <div>
              <strong>Detección térmica autónoma o acción manual</strong>
              <p>Las ampollas (85 °C) y sistemas B6/B12 (68 °C) se activan solos ante el calor del fuego, sin electricidad ni baterías.</p>
            </div>
          </div>
          <div class="step-item">
            <span class="step-num">02</span>
            <div>
              <strong>Extinción limpia con mínima cantidad de líquido</strong>
              <p>Su solución base acuosa sin halones enfría y desplaza el oxígeno utilizando una fracción mínima de líquido (referencia 1/20 frente a agua).</p>
            </div>
          </div>
          <div class="step-item">
            <span class="step-num">03</span>
            <div>
              <strong>Cero daños secundarios y fácil limpieza</strong>
              <p>Apto en presencia de equipos eléctricos hasta 1.000 V bajo condiciones del fabricante, sin polvos abrasivos ni corrosión.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Portafolio equilibrado: 3 productos con foto real individual + bloque horizontal BFE 2L/6L -->
    <section class="bonpet-lines">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow section-eyebrow--orange">Portafolio oficial Bonpet</span>
          <h2 class="section-heading">Especificaciones verificadas por línea de producto</h2>
        </div>

        <div class="lines-grid-3">
          @for (line of data.photoLines; track line.id) {
            <article class="line-card card-elevate">
              <div class="line-card__media">
                <img [src]="line.imageUrl" [alt]="line.name" loading="lazy" />
              </div>

              <div class="line-card__body">
                <span class="badge badge--orange-soft">{{ line.tag }}</span>
                <h3 class="line-card__title">{{ line.name }}</h3>
                <p class="line-card__act">{{ line.activation }}</p>
                <p class="line-card__desc">{{ line.description }}</p>

                <dl class="spec-list">
                  @for (sp of line.specs; track sp.label) {
                    <div class="spec-row">
                      <dt>{{ sp.label }}</dt>
                      <dd>{{ sp.value }}</dd>
                    </div>
                  }
                </dl>
              </div>
            </article>
          }
        </div>

        <!-- Bloque horizontal dedicado para Extintores portátiles BFE 2 L y 6 L (sin huecos vacíos ni fotos inventadas) -->
        <article class="bfe-band">
          <div class="bfe-band__intro">
            <span class="badge badge--green-soft">Portátiles · Larga vida útil (20 años)</span>
            <h3>Extintores portátiles Bonpet BFE 2 L y BFE 6 L</h3>
            <p>
              Operación manual base acuosa sin halones para oficinas, cocinas, comercios, vehículos e industria ligera, con excelente desempeño multiclase y vida útil de hasta 20 años con mantenimiento.
            </p>
            <a routerLink="/contacto" class="btn btn--sm btn--orange">Solicitar ficha BFE 2L / 6L</a>
          </div>

          <div class="tech-table-wrap">
            <table class="tech-table">
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Dimensiones</th>
                  <th>Peso</th>
                  <th>Rating</th>
                  <th>Vida útil / Garantía</th>
                </tr>
              </thead>
              <tbody>
                @for (m of data.bfeModels; track m.model) {
                  <tr>
                    <td><strong>{{ m.model }}</strong></td>
                    <td>{{ m.dimensions }}</td>
                    <td>{{ m.weight }}</td>
                    <td><strong>{{ m.rating }}</strong></td>
                    <td>{{ m.life }} · {{ m.warranty }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </article>

        <div class="accessories-note">
          <app-icon name="wrench" [size]="18" class="ico-orange" />
          <p>{{ data.accessoriesNote }}</p>
        </div>
      </div>
    </section>

    <!-- Casos documentados de extinción exitosa -->
    <section class="bonpet-cases bg-tech-grid">
      <div class="site-container">
        <div class="section-intro">
          <span class="cases-eyebrow">Historial documentado del fabricante</span>
          <h2 class="cases-title">Incendios reales extinguidos con éxito</h2>
          <p class="cases-sub">
            Registros documentados por Bonpet Systems en entornos eléctricos, industriales, cocinas y transporte.
          </p>
        </div>

        <div class="cases-grid">
          @for (c of documentedCases; track c.place) {
            <article class="case-card">
              <strong>{{ c.place }}</strong>
              <span>{{ c.event }}</span>
            </article>
          }
        </div>
      </div>
    </section>

    <app-applications-grid variant="light" title="Entornos ideales para protección localizada Bonpet" />
    <app-cta-banner
      title="Proteja tableros, cocinas, cuartos técnicos y vehículos 24/7"
      buttonLabel="Solicitar asesoría Bonpet"
    />
  `,
  styles: [
    `
      .bonpet-hero {
        position: relative;
        overflow: hidden;
        background-color: var(--surface-dark);
        color: var(--color-white);
        padding-block: clamp(4rem, 7vw, 6rem);
      }

      .bonpet-hero__bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .bonpet-hero__overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          98deg,
          rgba(18, 22, 20, 0.9) 0%,
          rgba(22, 26, 24, 0.66) 50%,
          rgba(22, 26, 24, 0.2) 100%
        );
      }

      .bonpet-hero__inner {
        position: relative;
        z-index: 2;
      }

      .bonpet-hero__content {
        max-width: 46rem;
      }

      .bonpet-hero__brand-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-4);
        margin-bottom: var(--space-5);
      }

      .bonpet-logo-pill {
        padding: 0.45rem 0.9rem;
        border-radius: var(--radius-lg);
        background-color: rgba(255, 255, 255, 0.96);

        img {
          height: 1.75rem;
          width: auto;
        }
      }

      .bonpet-hero__eyebrow,
      .cases-eyebrow {
        font-size: var(--text-xs);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-brand-gold);
      }

      .bonpet-hero__title {
        font-family: var(--font-display);
        font-size: clamp(2rem, 3.4vw, 2.95rem);
        font-weight: 800;
        line-height: 1.13;
        color: var(--color-white);
      }

      .bonpet-hero__sub {
        margin-top: var(--space-4);
        font-size: var(--text-base);
        line-height: 1.7;
        color: rgba(255, 255, 255, 0.9);
      }

      .bonpet-hero__badges {
        margin-top: var(--space-5);
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }

      .bonpet-pill {
        padding: 0.28rem 0.75rem;
        border-radius: var(--radius-full);
        background-color: rgba(240, 87, 0, 0.28);
        border: 1px solid rgba(254, 215, 170, 0.5);
        font-size: 11.5px;
        font-weight: 600;
        color: #ffedd5;
      }

      .bonpet-hero__actions {
        margin-top: var(--space-6);
      }

      .bonpet-how {
        padding-block: var(--space-16);
        background-color: var(--color-white);
      }

      .bonpet-how__grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-10);
        align-items: start;

        @media (min-width: 1024px) {
          grid-template-columns: 0.9fr 1.1fr;
        }
      }

      .bonpet-how__steps {
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
      }

      .steps-list {
        display: flex;
        flex-direction: column;
        gap: var(--space-5);
      }

      .step-item {
        display: flex;
        align-items: flex-start;
        gap: var(--space-4);
        padding: var(--space-5);
        border-radius: var(--radius-xl);
        background-color: var(--surface-subtle);
        border: 1px solid var(--border-default);

        strong {
          display: block;
          font-family: var(--font-display);
          font-size: var(--text-base);
          color: var(--text-primary);
        }

        p {
          margin-top: 4px;
          font-size: var(--text-xs);
          line-height: 1.65;
          color: var(--text-body);
        }
      }

      .step-num {
        width: 2.4rem;
        height: 2.4rem;
        border-radius: var(--radius-full);
        background-color: var(--color-brand-orange-soft);
        color: var(--color-brand-orange);
        border: 1px solid var(--color-brand-orange-border);
        font-family: var(--font-display);
        font-size: var(--text-xs);
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .bonpet-lines {
        padding-block: var(--space-16);
        background-color: var(--surface-warm);
        border-top: 1px solid var(--border-default);
        border-bottom: 1px solid var(--border-default);
      }

      .lines-grid-3 {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-6);

        @media (min-width: 1024px) {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .line-card {
        border-radius: var(--radius-2xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        border-top: 3.5px solid var(--color-brand-orange);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .line-card__media {
        height: 14rem;
        padding: var(--space-5);
        background: radial-gradient(circle at center, #ffffff 0%, #faf8f4 100%);
        border-bottom: 1px solid var(--border-default);
        display: flex;
        align-items: center;
        justify-content: center;

        img {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
        }
      }

      .line-card__body {
        padding: var(--space-6);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex: 1;
      }

      .line-card__title {
        margin-top: var(--space-3);
        font-family: var(--font-display);
        font-size: var(--text-xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .line-card__act {
        margin-top: 4px;
        font-size: var(--text-xs);
        font-weight: 600;
        color: var(--color-brand-orange);
      }

      .line-card__desc {
        margin-top: var(--space-2);
        font-size: var(--text-xs);
        line-height: 1.6;
        color: var(--text-body);
      }

      .spec-list {
        width: 100%;
        margin-top: auto;
        padding-top: var(--space-4);
      }

      .spec-row {
        display: flex;
        justify-content: space-between;
        gap: var(--space-3);
        padding-block: 0.5rem;
        border-top: 1px solid var(--color-slate-100);
        font-size: 12px;

        dt {
          font-weight: 700;
          color: var(--text-primary);
        }

        dd {
          text-align: right;
          color: var(--text-body);
        }
      }

      .bfe-band {
        margin-top: var(--space-8);
        padding: var(--space-7);
        border-radius: var(--radius-2xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-7);
        align-items: center;

        @media (min-width: 1024px) {
          grid-template-columns: 0.85fr 1.15fr;
        }
      }

      .bfe-band__intro {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--space-3);

        h3 {
          font-family: var(--font-display);
          font-size: var(--text-2xl);
          font-weight: 800;
          color: var(--text-primary);
        }

        p {
          font-size: var(--text-sm);
          line-height: 1.65;
          color: var(--text-body);
        }
      }

      .accessories-note {
        margin-top: var(--space-6);
        padding: var(--space-5);
        border-radius: var(--radius-xl);
        background-color: var(--color-white);
        border: 1px solid var(--color-brand-orange-border);
        display: flex;
        align-items: flex-start;
        gap: var(--space-3);
        font-size: var(--text-sm);
        color: var(--text-primary);
      }

      .ico-orange {
        color: var(--color-brand-orange);
        margin-top: 2px;
      }

      .bonpet-cases {
        padding-block: var(--space-14);
        background-color: var(--surface-dark);
        color: var(--color-white);
      }

      .cases-title {
        font-family: var(--font-display);
        font-size: var(--text-3xl);
        font-weight: 800;
        color: var(--color-white);
      }

      .cases-sub {
        font-size: var(--text-sm);
        color: rgba(255, 255, 255, 0.8);
      }

      .cases-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-4);

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 1024px) {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .case-card {
        padding: var(--space-5);
        border-radius: var(--radius-xl);
        background-color: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-left: 3px solid var(--color-brand-orange);

        strong {
          display: block;
          font-size: var(--text-sm);
          color: var(--color-white);
        }

        span {
          display: block;
          margin-top: 4px;
          font-size: var(--text-xs);
          color: rgba(255, 255, 255, 0.8);
        }
      }
    `,
  ],
})
export class BonpetPageComponent {
  protected readonly data = BONPET_DATA;
  protected readonly documentedCases = [
    { place: 'Aquafill Ljubljana (Yulon)', event: 'Fuego en estación de transformación eléctrica' },
    { place: 'Gasolina Energetika d.o.o.', event: 'Incendio en celda de transformación' },
    { place: 'Gorenje d.d. Velenje', event: 'Incendio en maquinaria industrial y planta de plásticos' },
    { place: 'Cooperativa Agrícola Sevnica', event: 'Sobrecalentamiento en sala de calderas' },
    { place: 'Gasolinera Komel Hoče', event: 'Incendio en estación de autoservicio' },
    { place: 'Barco de pesca "K2 Senior" (Noruega)', event: 'Incendio controlado a bordo en entorno marítimo' },
  ];
}
