import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../core/config/site.config';
import { F500_DATA } from '../../data/f500.data';
import { ApplicationsGridComponent } from '../../shared/components/applications-grid/applications-grid.component';
import { CtaBannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-f500-page',
  standalone: true,
  imports: [RouterLink, ApplicationsGridComponent, CtaBannerComponent, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Banner luminoso científico-industrial F-500 EA -->
    <section class="f500-hero hero-responsive" style="--hero-mobile-pos: 74% 48%">
      <img
        src="assets/images/editorial/hero-f500-action.jpg"
        alt="Brigadista industrial aplicando tecnología encapsuladora limpia contra incendios"
        class="f500-hero__bg hero-responsive__bg"
        loading="eager"
      />
      <div class="f500-hero__overlay hero-responsive__overlay" aria-hidden="true"></div>

      <div class="site-container f500-hero__grid hero-responsive__body">
        <div class="f500-hero__copy">
          <span class="f500-hero__eyebrow">{{ data.eyebrow }}</span>
          <h1 class="f500-hero__title hero-responsive__title">F-500 EA: ciencia molecular para extinción sin flúor</h1>
          <p class="f500-hero__sub hero-responsive__sub">{{ data.intro }}</p>

          <div class="f500-hero__badges">
            @for (b of data.badges; track b) {
              <span class="f500-pill">{{ b }}</span>
            }
          </div>

          <div class="f500-hero__actions hero-responsive__actions">
            <a routerLink="/contacto" class="btn btn--pill btn--gold">
              <span>Cotizar F-500 EA</span>
              <app-icon name="arrow-right" [size]="15" />
            </a>
            <a
              [href]="config.resources.downloadsDrive"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--pill btn--outline-white"
            >
              <app-icon name="download" [size]="15" />
              <span>Fichas técnicas</span>
            </a>
          </div>
        </div>

        <div class="f500-hero__showcase hero-responsive__showcase">
          <img
            src="assets/images/products/f500-concentrado.png"
            alt="Bidón oficial concentrado HCT F-500 EA cULus Classified"
            class="f500-hero__product"
          />
          <img
            src="assets/images/products/f500-extintor-colpa.png"
            alt="Extintor portátil acero inoxidable COLPA F-500 EA"
            class="f500-hero__product"
          />
        </div>
      </div>
    </section>

    <!-- Ciencia molecular y certificaciones -->
    <section class="f500-section">
      <div class="site-container">
        <div class="science-split">
          <div>
            <span class="section-eyebrow">Cómo funciona la tecnología</span>
            <h2 class="section-heading">Micelas esféricas que neutralizan vapores y calor</h2>
            <p class="science-text">
              A diferencia de las espumas convencionales que actúan de forma mecánica, F-500 EA modifica las propiedades físico-químicas del agua formando micelas esféricas que encapsulan el combustible, reducen la tensión superficial, detienen los radicales libres y previenen la reignición. Desarrollado y certificado desde 1997.
            </p>
          </div>

          <div class="certs-box">
            <span class="certs-box__title">Certificaciones y respaldos documentados</span>
            <div class="certs-box__list">
              @for (cert of data.certifications; track cert) {
                <span class="cert-chip">{{ cert }}</span>
              }
              <span class="cert-chip">DIN EN2 (SP 83/08)</span>
            </div>
            <a
              [href]="config.resources.certificationsDrive"
              target="_blank"
              rel="noopener noreferrer"
              class="certs-box__link"
            >
              <app-icon name="download" [size]="14" />
              <span>Consultar carpeta oficial de certificaciones</span>
            </a>
          </div>
        </div>

        <div class="mechanisms-grid">
          @for (mech of data.mechanisms; track mech.title) {
            <article class="mech-card">
              <div class="mech-card__icon"><app-icon [name]="mech.icon" [size]="20" /></div>
              <h3 class="mech-card__title">{{ mech.title }}</h3>
              <p class="mech-card__desc">{{ mech.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Selector interactivo de dosificación (0,5%–1% vs 3%) -->
    <section class="f500-dosage-section">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow section-eyebrow--orange">Dosificaciones de referencia del catálogo</span>
          <h2 class="section-heading">Seleccione el escenario de aplicación</h2>
          <div class="dosage-tabs" role="tablist" aria-label="Selector de dosificación F-500 EA">
            @for (dos of data.dosages; track dos.rate; let idx = $index) {
              <button
                type="button"
                role="tab"
                class="dosage-tab"
                [class.dosage-tab--active]="activeDosage() === idx"
                [attr.aria-selected]="activeDosage() === idx"
                (click)="activeDosage.set(idx)"
              >
                Dosificación {{ dos.rate }}
              </button>
            }
          </div>
        </div>

        @let currentDosage = data.dosages[activeDosage()];
        <div class="dosage-spotlight card-brand-outline">
          <div class="dosage-spotlight__rate">
            <span>Proporción recomendada</span>
            <strong>{{ currentDosage.rate }}</strong>
          </div>
          <div class="dosage-spotlight__body">
            <h3>{{ currentDosage.title }}</h3>
            <ul>
              @for (app of currentDosage.applications; track app) {
                <li><app-icon name="check-circle" [size]="16" class="ico-green" /><span>{{ app }}</span></li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Portafolio con correspondencia exacta de fotografías (0 duplicados, 0 fotos incorrectas) -->
    <section class="f500-section">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow">Portafolio con fotografía oficial</span>
          <h2 class="section-heading">Concentrados, extintores portátiles y dosificación precisa</h2>
        </div>

        <div class="photo-products-grid">
          <article class="photo-card card-elevate">
            <div class="photo-card__media">
              <img src="assets/images/products/f500-concentrado.png" alt="Concentrado oficial HCT F-500 EA" loading="lazy" />
            </div>
            <div class="photo-card__body">
              <span class="badge badge--green-soft">Agente concentrado</span>
              <h3>Concentrado F-500 EA</h3>
              <p class="photo-card__sub">Jerrican 1 / 5 gal · Bidón 55 gal · IBC 250 gal</p>
              <p class="photo-card__desc">
                Suministro para recarga de equipos portátiles, brigadas industriales, gabinetes en línea, sistemas fijos y remediación ambiental.
              </p>
            </div>
          </article>

          <article class="photo-card card-elevate">
            <div class="photo-card__media">
              <img src="assets/images/products/f500-extintor-colpa.png" alt="Extintor portátil acero inoxidable COLPA F-500 EA" loading="lazy" />
            </div>
            <div class="photo-card__body">
              <span class="badge badge--green-soft">Equipos portátiles</span>
              <h3>Extintores portátiles F-500 EA</h3>
              <p class="photo-card__sub">0,8 gal (~1,5 L) · 1,5 gal (~4 L) · 2,5 gal (~6 L) · 3,5 gal (~9 L)</p>
              <p class="photo-card__desc">
                Cilindros de acero inoxidable listos para respuesta inmediata en fuegos A, B, C, D, K, baterías de ion litio y paneles solares.
              </p>
            </div>
          </article>

          <article class="photo-card card-elevate">
            <div class="photo-card__media">
              <img src="assets/images/products/f500-tko-nozzle.jpg" alt="Boquilla dosificadora TKO Nozzle F-500 EA" loading="lazy" />
            </div>
            <div class="photo-card__body">
              <span class="badge badge--green-soft">Accesorio dosificador</span>
              <h3>TKO Nozzle</h3>
              <p class="photo-card__sub">Reservorio 2 L · 75 lpm / 20 gpm · 7 bar · 1½" NH-NST</p>
              <p class="photo-card__desc">
                Boquilla de precisión con alcance de chorro 8 m / niebla 4 m y dial de dosificación ajustable a 0,5 %, 1 % o 3 %.
              </p>
            </div>
          </article>
        </div>

        <!-- Configuraciones técnicas especializadas (sin fotos repetidas ni ficticias) -->
        <div class="specs-header">
          <span class="section-eyebrow section-eyebrow--orange">Configuraciones especiales del catálogo</span>
          <h3 class="specs-heading">Soluciones móviles, de penetración y en línea</h3>
        </div>

        <div class="special-grid">
          <article class="special-card">
            <div class="special-card__head">
              <div class="special-card__icon"><app-icon name="shield" [size]="20" /></div>
              <div>
                <span class="special-card__cat">Alta capacidad móvil</span>
                <h4>Equipo sobre ruedas (10 gal / 40 L aprox.)</h4>
              </div>
            </div>
            <p>Diseñado para áreas industriales de mayor carga combustible, permitiendo desplazamiento ágil por un solo operador.</p>
          </article>

          <article class="special-card">
            <div class="special-card__head">
              <div class="special-card__icon"><app-icon name="wrench" [size]="20" /></div>
              <div>
                <span class="special-card__cat">Intervención fija y móvil</span>
                <h4>Gabinete en línea y remolques a medida</h4>
              </div>
            </div>
            <p>Gabinete en acero al carbono rojo con 2 jerricanes F-500 EA, eductor en línea 1½", manguera doble chaqueta de 30 m y boquilla en bronce; además de configuraciones móviles diseñadas caso a caso.</p>
          </article>

          <article class="special-card special-card--wide">
            <div class="special-card__head">
              <div class="special-card__icon"><app-icon name="zap" [size]="20" /></div>
              <div>
                <span class="special-card__cat">Incendios profundos en silos, bunkers y depósitos a granel</span>
                <h4>Piercing Rod System — Protocolo técnico en 4 pasos</h4>
              </div>
            </div>
            <div class="piercing-steps">
              <div><strong>01. Localizar</strong><span>Ubicar focos profundos con cámara termográfica.</span></div>
              <div><strong>02. Preparar</strong><span>Alistar línea de washdown y mezcla F-500 EA.</span></div>
              <div><strong>03. Inyectar</strong><span>Penetrar e inyectar el encapsulador en el foco.</span></div>
              <div><strong>04. Monitorear</strong><span>Verificar enfriamiento y evitar reignición.</span></div>
            </div>
          </article>
        </div>

        <!-- Bloque editorial Forestal / Mochila 20 L con imagen ambiental contextual -->
        <article class="forest-banner">
          <img
            src="assets/images/products/ambiental-forestal.jpg"
            alt="Entorno forestal y vegetación para control de incendios y protección ambiental"
            loading="lazy"
          />
          <div class="forest-banner__content">
            <span class="badge badge--green-soft">Aplicación forestal y zonas remotas</span>
            <h3>Sistema portátil a batería tipo mochila (20 litros)</h3>
            <p>
              Autonomía ergonómica para brigadas forestales e intervenciones en terreno de difícil acceso. Incluye recipiente de premezcla, pistola de presión, boquillas de chorro directo y abanico/niebla, manguera, batería recargable con cargador y maletín ergonómico.
            </p>
            <a routerLink="/contacto" class="btn btn--sm btn--primary">Solicitar ficha de mochila 20 L</a>
          </div>
        </article>
      </div>
    </section>

    <!-- Tabla comparativa verificada -->
    <section class="f500-warm">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow">Evidencia comparativa del catálogo</span>
          <h2 class="section-heading">F-500 EA frente a agua y espumas convencionales</h2>
        </div>

        <div class="tech-table-wrap">
          <table class="tech-table">
            <thead>
              <tr>
                <th>Criterio operativo</th>
                <th>F-500 EA (Encapsulador)</th>
                <th>Agua</th>
                <th>Espumas convencionales</th>
              </tr>
            </thead>
            <tbody>
              @for (row of data.comparison; track row.criterion) {
                <tr>
                  <td><strong>{{ row.criterion }}</strong></td>
                  <td class="cell-highlight">{{ row.f500 }}</td>
                  <td>{{ row.water }}</td>
                  <td>{{ row.foam }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <app-applications-grid variant="light" title="Sectores de aplicación F-500 EA" />
    <app-cta-banner
      title="¿Necesita especificar F-500 EA para su planta, brigada o proyecto?"
      buttonLabel="Solicitar asesoría F-500 EA"
    />
  `,
  styles: [
    `
      .f500-hero {
        position: relative;
        overflow: hidden;
        background-color: var(--surface-forest);
        color: var(--color-white);
        padding-block: clamp(3.5rem, 6vw, 5.25rem);
      }

      .f500-hero__bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .f500-hero__overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          98deg,
          rgba(7, 36, 26, 0.9) 0%,
          rgba(7, 36, 26, 0.72) 52%,
          rgba(7, 36, 26, 0.34) 100%
        );
      }

      .f500-hero__grid {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-8);
        align-items: center;

        @media (min-width: 1024px) {
          grid-template-columns: 1.2fr 0.8fr;
        }
      }

      .f500-hero__eyebrow {
        display: inline-block;
        font-size: var(--text-xs);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-brand-gold);
      }

      .f500-hero__title {
        margin-top: var(--space-2);
        font-family: var(--font-display);
        font-size: clamp(2rem, 3.3vw, 2.85rem);
        font-weight: 800;
        line-height: 1.13;
        color: var(--color-white);
      }

      .f500-hero__sub {
        margin-top: var(--space-4);
        max-width: 40rem;
        font-size: var(--text-base);
        line-height: 1.7;
        color: rgba(255, 255, 255, 0.9);
      }

      .f500-hero__badges {
        margin-top: var(--space-5);
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }

      .f500-pill {
        padding: 0.28rem 0.75rem;
        border-radius: var(--radius-full);
        background-color: rgba(0, 153, 102, 0.32);
        border: 1px solid rgba(167, 243, 208, 0.45);
        font-size: 11.5px;
        font-weight: 600;
        color: #ecfdf5;
      }

      .f500-hero__actions {
        margin-top: var(--space-6);
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-3);
      }

      .f500-hero__showcase {
        padding: var(--space-6);
        border-radius: var(--radius-2xl);
        background-color: rgba(255, 255, 255, 0.96);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-4);
        box-shadow: var(--shadow-xl);
      }

      .f500-hero__product {
        max-height: 15rem;
        max-width: 46%;
        object-fit: contain;
      }

      .f500-section {
        padding-block: var(--space-16);
        background-color: var(--color-white);
      }

      .f500-dosage-section,
      .f500-warm {
        padding-block: var(--space-14);
        background-color: var(--surface-warm);
        border-top: 1px solid var(--border-default);
        border-bottom: 1px solid var(--border-default);
      }

      .science-split {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-8);
        margin-bottom: var(--space-10);

        @media (min-width: 1024px) {
          grid-template-columns: 1.15fr 0.85fr;
        }
      }

      .science-text {
        margin-top: var(--space-3);
        font-size: var(--text-base);
        line-height: 1.75;
        color: var(--text-body);
      }

      .certs-box {
        padding: var(--space-6);
        border-radius: var(--radius-xl);
        background: var(--gradient-hero-bg);
        border: 1px solid var(--border-default);
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .certs-box__title {
        font-family: var(--font-display);
        font-size: var(--text-sm);
        font-weight: 800;
        color: var(--text-primary);
      }

      .certs-box__list {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }

      .cert-chip {
        padding: 0.25rem 0.7rem;
        border-radius: var(--radius-full);
        background-color: var(--color-white);
        border: 1px solid var(--color-brand-green-border);
        font-size: 11.5px;
        font-weight: 600;
        color: var(--color-brand-green-darker);
      }

      .certs-box__link {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        font-size: var(--text-xs);
        font-weight: 700;
        color: var(--color-brand-green-dark);

        &:hover {
          color: var(--color-brand-orange);
        }
      }

      .mechanisms-grid {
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

      .mech-card {
        padding: var(--space-6);
        border-radius: var(--radius-xl);
        background-color: var(--surface-subtle);
        border: 1px solid var(--border-default);
      }

      .mech-card__icon {
        width: 2.7rem;
        height: 2.7rem;
        border-radius: var(--radius-lg);
        background: var(--gradient-brand);
        color: var(--color-white);
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: var(--space-4);
      }

      .mech-card__title {
        font-family: var(--font-display);
        font-size: var(--text-base);
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: var(--space-2);
      }

      .mech-card__desc {
        font-size: var(--text-xs);
        line-height: 1.65;
        color: var(--text-body);
      }

      .dosage-tabs {
        margin-top: var(--space-4);
        display: inline-flex;
        gap: var(--space-2);
        padding: 0.3rem;
        border-radius: var(--radius-full);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
      }

      .dosage-tab {
        padding: 0.5rem 1.15rem;
        border-radius: var(--radius-full);
        font-size: var(--text-xs);
        font-weight: 700;
        color: var(--text-body);
        transition: all var(--transition-fast);
      }

      .dosage-tab--active {
        background-color: var(--color-brand-green);
        color: var(--color-white);
      }

      .dosage-spotlight {
        max-width: 56rem;
        margin-inline: auto;
        padding: var(--space-7);
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-6);
        align-items: center;

        @media (min-width: 768px) {
          grid-template-columns: 15rem 1fr;
        }
      }

      .dosage-spotlight__rate {
        padding: var(--space-5);
        border-radius: var(--radius-xl);
        background: var(--gradient-brand);
        color: var(--color-white);
        text-align: center;

        span {
          display: block;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          opacity: 0.9;
        }

        strong {
          display: block;
          margin-top: 4px;
          font-family: var(--font-display);
          font-size: var(--text-3xl);
          font-weight: 800;
        }
      }

      .dosage-spotlight__body {
        h3 {
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: var(--space-3);
        }

        ul {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: var(--text-sm);
          color: var(--text-body);
        }

        li {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
        }
      }

      .ico-green {
        color: var(--color-brand-green);
        margin-top: 2px;
      }

      .specs-header {
        margin-top: var(--space-14);
        margin-bottom: var(--space-6);
      }

      .specs-heading {
        margin-top: 4px;
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .special-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-5);

        @media (min-width: 1024px) {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .special-card {
        padding: var(--space-6);
        border-radius: var(--radius-xl);
        background-color: var(--surface-subtle);
        border: 1px solid var(--border-default);

        p {
          margin-top: var(--space-3);
          font-size: var(--text-sm);
          line-height: 1.65;
          color: var(--text-body);
        }
      }

      .special-card--wide {
        @media (min-width: 1024px) {
          grid-column: 1 / -1;
        }
      }

      .special-card__head {
        display: flex;
        align-items: center;
        gap: var(--space-3);

        h4 {
          font-family: var(--font-display);
          font-size: var(--text-lg);
          font-weight: 800;
          color: var(--text-primary);
        }
      }

      .special-card__icon {
        width: 2.6rem;
        height: 2.6rem;
        border-radius: var(--radius-lg);
        background: var(--gradient-brand-soft);
        color: var(--color-brand-green-dark);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .special-card__cat {
        display: block;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--color-brand-orange);
      }

      .piercing-steps {
        margin-top: var(--space-5);
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-3);

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 1024px) {
          grid-template-columns: repeat(4, 1fr);
        }

        div {
          padding: var(--space-4);
          border-radius: var(--radius-lg);
          background-color: var(--color-white);
          border: 1px solid var(--border-default);
        }

        strong {
          display: block;
          font-size: var(--text-xs);
          color: var(--color-brand-green-dark);
        }

        span {
          display: block;
          margin-top: 4px;
          font-size: var(--text-xs);
          color: var(--text-body);
          line-height: 1.5;
        }
      }

      .forest-banner {
        margin-top: var(--space-8);
        border-radius: var(--radius-2xl);
        overflow: hidden;
        border: 1px solid var(--border-default);
        background-color: var(--surface-subtle);
        display: grid;
        grid-template-columns: 1fr;

        @media (min-width: 768px) {
          grid-template-columns: 0.9fr 1.1fr;
        }

        img {
          width: 100%;
          height: 100%;
          min-height: 15rem;
          object-fit: cover;
        }
      }

      .forest-banner__content {
        padding: var(--space-7);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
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

      .cell-highlight {
        font-weight: 700;
        color: var(--color-brand-green-darker);
      }
    `,
  ],
})
export class F500PageComponent {
  protected readonly data = F500_DATA;
  protected readonly config = SITE_CONFIG;
  protected readonly activeDosage = signal(0);
}
