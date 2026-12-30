import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COLPA_SERVICES, TECHNICAL_METRICS } from '../../../data/home.data';
import { AppIconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-brands-strip',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Productos Oficiales sobre fondo claro luminoso (alineado a referencia del cliente) -->
    <section class="showcase-light">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow">Portafolio representado oficialmente</span>
          <h2 class="section-heading">Dos tecnologías líderes, un mismo estándar de seguridad</h2>
          <p class="section-lead">
            Combinamos el poder encapsulador molecular de F-500 EA con la protección localizada autónoma de Bonpet para cubrir desde emergencias industriales mayores hasta espacios técnicos cerrados.
          </p>
        </div>

        <div class="showcase-grid">
          <article class="brand-panel card-brand-outline card-elevate">
            <div class="brand-panel__media">
              <img
                src="assets/images/products/f500-extintor-colpa.png"
                alt="Extintor portátil en acero inoxidable COLPA Fire Innovation con F-500 EA"
                loading="lazy"
              />
              <img
                src="assets/images/products/f500-concentrado.png"
                alt="Concentrado HCT F-500 EA certificado cULus"
                loading="lazy"
              />
            </div>
            <div class="brand-panel__body">
              <span class="badge badge--green-soft">Hazard Control Technologies · EE.UU.</span>
              <h3 class="brand-panel__title">F-500 EA</h3>
              <p class="brand-panel__sub">Tecnología Encapsuladora · NFPA 18A · 100 % Libre de Flúor</p>
              <p class="brand-panel__desc">
                Modifica las propiedades del agua formando micelas esféricas que encapsulan combustibles, enfrían rápidamente y eliminan vapores inflamables sin generar espuma fluorada.
              </p>
              <ul class="brand-panel__bullets">
                <li><app-icon name="check" [size]="14" class="ico-green" /> Incendios A, B, C, D, K, baterías de ion litio y paneles solares</li>
                <li><app-icon name="check" [size]="14" class="ico-green" /> Control de derrames, olores ofensivos y remediación ambiental</li>
                <li><app-icon name="check" [size]="14" class="ico-green" /> Concentrados, portátiles, TKO Nozzle, mochila 20 L y gabinetes</li>
              </ul>
              <a routerLink="/f-500-ea" class="btn btn--pill btn--primary">
                <span>Explorar F-500 EA</span>
                <app-icon name="arrow-right" [size]="15" />
              </a>
            </div>
          </article>

          <article class="brand-panel card-brand-outline card-elevate">
            <div class="brand-panel__media brand-panel__media--bonpet">
              <img
                src="assets/images/products/bonpet-ampolla.png"
                alt="Ampolla automática Bonpet 600 ml"
                loading="lazy"
              />
              <img
                src="assets/images/products/bonpet-granada.png"
                alt="Granada Bonpet 500 ml"
                loading="lazy"
              />
              <img
                src="assets/images/products/bonpet-sistema-b12.png"
                alt="Sistema automático Bonpet B12"
                loading="lazy"
              />
            </div>
            <div class="brand-panel__body">
              <div class="bonpet-head">
                <span class="badge badge--orange-soft">Bonpet Systems d.o.o. · Eslovenia, UE</span>
                <img src="assets/images/brand/logo-bonpet.png" alt="Logo oficial Bonpet Systems" class="bonpet-logo-mini" />
              </div>
              <h3 class="brand-panel__title">Bonpet</h3>
              <p class="brand-panel__sub">Protección Localizada Manual y Automática · Base Acuosa sin Halones</p>
              <p class="brand-panel__desc">
                Respuesta inicial limpia y autónoma para tableros eléctricos (hasta 1.000 V), cuartos técnicos, cocinas, vehículos y maquinaria, con menor daño a los equipos y fácil limpieza.
              </p>
              <ul class="brand-panel__bullets">
                <li><app-icon name="check" [size]="14" class="ico-orange" /> Ampolla automática 600 ml: activación térmica a 85 °C ± 5 °C, 5 años sin mantenimiento</li>
                <li><app-icon name="check" [size]="14" class="ico-orange" /> Sistemas automáticos B6 (6 L) y B12 (12 L) con bulbo estándar 68 °C</li>
                <li><app-icon name="check" [size]="14" class="ico-orange" /> Extintores BFE 2 L / 6 L (20 años vida útil) y Granada 500 ml</li>
              </ul>
              <a routerLink="/bonpet" class="btn btn--pill btn--orange">
                <span>Explorar Bonpet</span>
                <app-icon name="arrow-right" [size]="15" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Banda de métricas verificadas con contraste limpio -->
    <section class="metrics-band bg-tech-grid">
      <div class="site-container metrics-strip">
        @for (metric of metrics; track metric.label) {
          <div class="metric-item">
            <span class="metric-item__val">{{ metric.value }}</span>
            <strong class="metric-item__lbl">{{ metric.label }}</strong>
            <p class="metric-item__det">{{ metric.detail }}</p>
          </div>
        }
      </div>
    </section>

    <!-- Servicios COLPA (5 capacidades) -->
    <section class="services-section">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow section-eyebrow--orange">Acompañamiento técnico COLPA</span>
          <h2 class="section-heading">Cinco capacidades que respaldan cada proyecto</h2>
        </div>

        <div class="services-grid">
          @for (srv of services; track srv.number) {
            <article class="service-card">
              <div class="service-card__top">
                <span class="service-card__num">{{ srv.number }}</span>
                <div class="service-card__icon">
                  <app-icon [name]="srv.icon" [size]="18" />
                </div>
              </div>
              <h3 class="service-card__title">{{ srv.title }}</h3>
              <p class="service-card__desc">{{ srv.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .showcase-light {
        padding-block: var(--space-16);
        background-color: var(--color-white);
      }

      .showcase-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-7);

        @media (min-width: 1024px) {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .brand-panel {
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .brand-panel__media {
        height: 15.5rem;
        background: linear-gradient(155deg, #eef6f1 0%, #e4efe8 100%);
        border-bottom: 1px solid var(--border-default);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-5);
        padding: var(--space-5);

        img {
          max-height: 100%;
          max-width: 44%;
          object-fit: contain;
          filter: drop-shadow(0 12px 18px rgba(8, 36, 27, 0.16));
        }
      }

      .brand-panel__media--bonpet img {
        max-width: 30%;
      }

      .brand-panel__body {
        padding: var(--space-7);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex: 1;
      }

      .bonpet-head {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
        flex-wrap: wrap;
      }

      .bonpet-logo-mini {
        height: 1.55rem;
        width: auto;
        object-fit: contain;
      }

      .brand-panel__title {
        margin-top: var(--space-3);
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .brand-panel__sub {
        font-size: var(--text-xs);
        font-weight: 700;
        color: var(--color-brand-green-dark);
        margin-top: 2px;
      }

      .brand-panel__desc {
        margin-top: var(--space-3);
        font-size: var(--text-sm);
        line-height: 1.65;
        color: var(--text-body);
      }

      .brand-panel__bullets {
        margin-block: var(--space-4) var(--space-6);
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        font-size: var(--text-xs);
        color: var(--text-body);

        li {
          display: flex;
          align-items: flex-start;
          gap: 0.45rem;
        }
      }

      .ico-green {
        color: var(--color-brand-green);
        margin-top: 2px;
      }

      .ico-orange {
        color: var(--color-brand-orange);
        margin-top: 2px;
      }

      .metrics-band {
        padding-block: var(--space-12);
        background-color: var(--surface-forest);
        color: var(--color-white);
      }

      .metrics-strip {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-5);

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 1024px) {
          grid-template-columns: repeat(4, 1fr);
        }
      }

      .metric-item {
        padding: var(--space-5);
        border-radius: var(--radius-xl);
        background-color: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
      }

      .metric-item__val {
        display: block;
        font-family: var(--font-display);
        font-size: var(--text-3xl);
        font-weight: 800;
        color: var(--color-brand-gold);
      }

      .metric-item__lbl {
        display: block;
        margin-top: var(--space-2);
        font-size: var(--text-sm);
        color: var(--color-white);
      }

      .metric-item__det {
        margin-top: var(--space-1);
        font-size: var(--text-xs);
        line-height: 1.55;
        color: rgba(255, 255, 255, 0.78);
      }

      .services-section {
        padding-block: var(--space-16);
        background-color: var(--color-white);
      }

      .services-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-4);

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 1024px) {
          grid-template-columns: repeat(5, 1fr);
        }
      }

      .service-card {
        padding: var(--space-5);
        border-radius: var(--radius-xl);
        background-color: var(--surface-subtle);
        border: 1px solid var(--border-default);
        transition: border-color var(--transition-fast), transform var(--transition-fast);

        &:hover {
          border-color: var(--color-brand-green-border);
          transform: translateY(-2px);
        }
      }

      .service-card__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: var(--space-3);
      }

      .service-card__num {
        font-family: var(--font-display);
        font-size: var(--text-xl);
        font-weight: 800;
        color: var(--color-brand-orange);
      }

      .service-card__icon {
        width: 2.2rem;
        height: 2.2rem;
        border-radius: var(--radius-lg);
        background-color: var(--color-white);
        color: var(--color-brand-green-dark);
        border: 1px solid var(--border-default);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .service-card__title {
        font-family: var(--font-display);
        font-size: var(--text-sm);
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: var(--space-2);
      }

      .service-card__desc {
        font-size: var(--text-xs);
        line-height: 1.6;
        color: var(--text-body);
      }
    `,
  ],
})
export class BrandsStripComponent {
  protected readonly metrics = TECHNICAL_METRICS;
  protected readonly services = COLPA_SERVICES;
}
