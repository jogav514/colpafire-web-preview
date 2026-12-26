import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NOSOTROS_DATA } from '../../data/nosotros.data';
import { CtaBannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-nosotros-page',
  standalone: true,
  imports: [RouterLink, CtaBannerComponent, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Banner editorial fotográfico alineado estrictamente a .site-container -->
    <section class="about-hero hero-responsive" style="--hero-mobile-pos: 62% 24%">
      <img
        src="assets/images/editorial/nosotros-ingenieria.jpg"
        alt="Equipo de ingeniería técnica evaluando soluciones sostenibles de seguridad industrial"
        class="about-hero__bg hero-responsive__bg"
        loading="eager"
      />
      <div class="about-hero__overlay hero-responsive__overlay" aria-hidden="true"></div>
      <div class="site-container about-hero__inner hero-responsive__body">
        <div class="about-hero__content">
          <span class="about-hero__eyebrow">{{ data.eyebrow }}</span>
          <h1 class="about-hero__title hero-responsive__title">{{ data.headline }}</h1>
          <p class="about-hero__sub hero-responsive__sub">
            Combinamos capacidad técnica, seguridad operativa y responsabilidad ambiental para proteger personas, activos y continuidad empresarial en Colombia.
          </p>
        </div>
      </div>
    </section>

    <!-- Concepto y diferenciadores -->
    <section class="about-section">
      <div class="site-container about-grid">
        <div class="about-copy">
          <span class="section-eyebrow">Quiénes somos</span>
          <h2 class="section-heading">Soluciones estructuradas desde el riesgo real</h2>
          <p class="about-text">{{ data.concept }}</p>
          <p class="about-text">{{ data.commercialApproach }}</p>
          <blockquote class="about-quote">“{{ data.quote }}”</blockquote>
        </div>

        <div class="about-diff card-brand-outline">
          <span class="section-eyebrow section-eyebrow--orange">¿Qué nos distingue?</span>
          <h3 class="about-diff__title">Seis pilares de diferenciación</h3>
          <ul class="about-diff__list">
            @for (item of data.differentiators; track item) {
              <li>
                <app-icon name="check-circle" [size]="17" class="about-diff__icon" />
                <span>{{ item }}</span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>

    <!-- Misión y Visión sobre banda luminosa-contraste -->
    <section class="mv-band bg-tech-grid">
      <div class="site-container mv-grid">
        <article class="mv-card">
          <span class="mv-tag">Propósito corporativo</span>
          <h2 class="mv-card__title">Misión</h2>
          <p class="mv-card__text">{{ data.mission }}</p>
        </article>

        <article class="mv-card">
          <span class="mv-tag mv-tag--gold">Proyección estratégica</span>
          <h2 class="mv-card__title">Visión</h2>
          <p class="mv-card__text">{{ data.vision }}</p>
        </article>
      </div>
    </section>

    <!-- Valores y Personalidad -->
    <section class="values-section">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow">Cultura y personalidad</span>
          <h2 class="section-heading">Valores que respaldan cada recomendación técnica</h2>
        </div>

        <div class="values-grid">
          @for (val of data.values; track val.title) {
            <article class="value-card">
              <div class="value-card__icon">
                <app-icon [name]="val.icon" [size]="22" />
              </div>
              <h3 class="value-card__title">{{ val.title }}</h3>
              <p class="value-card__desc">{{ val.description }}</p>
            </article>
          }
        </div>

        <div class="personality-strip">
          @for (item of data.personality; track item.title; let idx = $index) {
            <article class="personality-item">
              <span class="personality-item__num">0{{ idx + 1 }}</span>
              <h3 class="personality-item__title">{{ item.title }}</h3>
              <p class="personality-item__desc">{{ item.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Marcas representadas con activos auténticos -->
    <section class="brands-section">
      <div class="site-container">
        <div class="section-intro">
          <span class="section-eyebrow section-eyebrow--orange">Representaciones oficiales</span>
          <h2 class="section-heading">Alianzas tecnológicas internacionales</h2>
        </div>

        <div class="brands-grid">
          <article class="brand-card card-brand-outline">
            <div class="brand-card__visual">
              <img src="assets/images/products/f500-concentrado.png" alt="Concentrado oficial HCT F-500 EA" loading="lazy" />
            </div>
            <div class="brand-card__content">
              <span class="badge badge--green-soft">Hazard Control Technologies · EE.UU.</span>
              <h3 class="brand-card__title">F-500 EA</h3>
              <p class="brand-card__tag">100 % Libre de Flúor · Tecnología encapsuladora (NFPA 18A)</p>
              <a routerLink="/f-500-ea" class="btn btn--sm btn--primary">
                <span>Ver portafolio F-500 EA</span>
                <app-icon name="arrow-right" [size]="14" />
              </a>
            </div>
          </article>

          <article class="brand-card card-brand-outline">
            <div class="brand-card__visual">
              <img src="assets/images/brand/logo-bonpet.png" alt="Logotipo oficial Bonpet Systems" loading="lazy" />
            </div>
            <div class="brand-card__content">
              <span class="badge badge--orange-soft">Bonpet Systems d.o.o. · Eslovenia, UE</span>
              <h3 class="brand-card__title">Bonpet</h3>
              <p class="brand-card__tag">Activación manual o automática · Base acuosa sin halones</p>
              <a routerLink="/bonpet" class="btn btn--sm btn--orange">
                <span>Ver portafolio Bonpet</span>
                <app-icon name="arrow-right" [size]="14" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <app-cta-banner />
  `,
  styles: [
    `
      .about-hero {
        position: relative;
        overflow: hidden;
        background-color: var(--surface-forest);
        color: var(--color-white);
        padding-block: clamp(4rem, 7vw, 6rem);
      }

      .about-hero__bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 26%;
      }

      .about-hero__overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          96deg,
          rgba(7, 36, 26, 0.88) 0%,
          rgba(7, 36, 26, 0.64) 48%,
          rgba(7, 36, 26, 0.18) 100%
        );
      }

      .about-hero__inner {
        position: relative;
        z-index: 2;
      }

      .about-hero__content {
        max-width: 44rem;
      }

      .about-hero__eyebrow {
        display: inline-block;
        font-size: var(--text-xs);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--color-brand-gold);
        margin-bottom: var(--space-3);
      }

      .about-hero__title {
        font-family: var(--font-display);
        font-size: clamp(2rem, 3.4vw, 2.95rem);
        font-weight: 800;
        line-height: 1.14;
        color: var(--color-white);
      }

      .about-hero__sub {
        margin-top: var(--space-4);
        font-size: var(--text-base);
        line-height: 1.72;
        color: rgba(255, 255, 255, 0.92);
      }

      .about-section,
      .values-section {
        padding-block: var(--space-16);
        background-color: var(--color-white);
      }

      .about-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-8);
        align-items: start;

        @media (min-width: 1024px) {
          grid-template-columns: 1.15fr 0.85fr;
        }
      }

      .about-copy {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .about-text {
        font-size: var(--text-base);
        line-height: 1.75;
        color: var(--text-body);
      }

      .about-quote {
        padding: var(--space-5);
        border-left: 4px solid var(--color-brand-green);
        background-color: var(--color-brand-green-soft);
        border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
        font-size: var(--text-sm);
        font-weight: 600;
        line-height: 1.65;
        color: var(--color-brand-green-darker);
      }

      .about-diff {
        padding: var(--space-7);
      }

      .about-diff__title {
        margin-top: var(--space-2);
        font-family: var(--font-display);
        font-size: var(--text-xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .about-diff__list {
        margin-top: var(--space-5);
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
        font-size: var(--text-sm);
        color: var(--text-body);

        li {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
        }
      }

      .about-diff__icon {
        color: var(--color-brand-green);
        margin-top: 2px;
      }

      .mv-band {
        padding-block: var(--space-14);
        background-color: var(--surface-forest);
        color: var(--color-white);
      }

      .mv-grid,
      .brands-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-6);

        @media (min-width: 768px) {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .mv-card {
        padding: var(--space-8);
        border-radius: var(--radius-2xl);
        background-color: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.16);
      }

      .mv-tag {
        display: inline-block;
        padding: 0.25rem 0.75rem;
        border-radius: var(--radius-full);
        background-color: rgba(0, 153, 102, 0.3);
        color: #a7f3d0;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }

      .mv-tag--gold {
        background-color: rgba(212, 175, 55, 0.24);
        color: #fef08a;
      }

      .mv-card__title {
        margin-top: var(--space-4);
        font-family: var(--font-display);
        font-size: var(--text-3xl);
        font-weight: 800;
        color: var(--color-white);
      }

      .mv-card__text {
        margin-top: var(--space-3);
        font-size: var(--text-sm);
        line-height: 1.8;
        color: rgba(255, 255, 255, 0.88);
      }

      .values-grid,
      .personality-strip {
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

      .value-card {
        padding: var(--space-6);
        border-radius: var(--radius-xl);
        background-color: var(--surface-subtle);
        border: 1px solid var(--border-default);
      }

      .value-card__icon {
        width: 2.9rem;
        height: 2.9rem;
        border-radius: var(--radius-full);
        background: var(--gradient-brand);
        color: var(--color-white);
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: var(--space-4);
      }

      .value-card__title,
      .personality-item__title {
        font-family: var(--font-display);
        font-size: var(--text-lg);
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: var(--space-2);
      }

      .value-card__desc,
      .personality-item__desc {
        font-size: var(--text-xs);
        line-height: 1.65;
        color: var(--text-body);
      }

      .personality-strip {
        margin-top: var(--space-10);
        padding-top: var(--space-10);
        border-top: 1px solid var(--border-default);
      }

      .personality-item {
        padding: var(--space-5);
        border-radius: var(--radius-xl);
        background-color: var(--surface-warm);
        border-top: 3px solid var(--color-brand-orange);
      }

      .personality-item__num {
        font-family: var(--font-display);
        font-size: var(--text-xs);
        font-weight: 800;
        color: var(--color-brand-orange);
      }

      .brands-section {
        padding-block: var(--space-16);
        background-color: var(--surface-subtle);
        border-top: 1px solid var(--border-default);
      }

      .brand-card {
        padding: var(--space-6);
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-5);
        align-items: center;

        @media (min-width: 640px) {
          grid-template-columns: 9rem 1fr;
        }
      }

      .brand-card__visual {
        height: 8.5rem;
        border-radius: var(--radius-lg);
        background-color: var(--surface-subtle);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--space-3);

        img {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
        }
      }

      .brand-card__content {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--space-2);
      }

      .brand-card__title {
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .brand-card__tag {
        font-size: var(--text-xs);
        color: var(--text-body);
        margin-bottom: var(--space-2);
      }
    `,
  ],
})
export class NosotrosPageComponent {
  protected readonly data = NOSOTROS_DATA;
}
