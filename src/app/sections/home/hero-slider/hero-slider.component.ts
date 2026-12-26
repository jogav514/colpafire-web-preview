import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../../../shared/components/icon/icon.component';

interface DynamicHeroSlide {
  id: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix: string;
  description: string;
  primaryCta: { label: string; route: string };
  secondaryCta: { label: string; route: string };
  imageUrl: string;
  imageAlt: string;
  mobilePos: string;
  highlightTag: string;
  highlightDetail: string;
}

const HERO_SLIDES: DynamicHeroSlide[] = [
  {
    id: 'colpa-corporativo',
    eyebrow: 'COLPA · Fire Innovation & Green Tech',
    titlePrefix: 'Ingeniería ',
    titleAccent: 'sostenible y segura',
    titleSuffix: ' para emergencias y gestión de riesgos',
    description:
      'Desarrollamos, integramos y suministramos soluciones tecnológicas limpias para protección contra incendios, control ambiental y aplicaciones industriales con respaldo técnico en Colombia.',
    primaryCta: { label: 'Solicitar asesoría técnica', route: '/contacto' },
    secondaryCta: { label: 'Conocer a COLPA', route: '/nosotros' },
    imageUrl: 'assets/images/editorial/hero-colpa-industrial.jpg',
    imageAlt: 'Especialista industrial revisando sistemas modernos de supresión contra incendios',
    mobilePos: '68% 24%',
    highlightTag: 'Enfoque integral',
    highlightDetail: 'Diagnóstico · Suministro · Capacitación · Soporte',
  },
  {
    id: 'f500-tecnologia',
    eyebrow: 'Hazard Control Technologies · EE.UU.',
    titlePrefix: 'F-500 EA: ',
    titleAccent: 'encapsulamiento molecular',
    titleSuffix: ' 100 % libre de flúor',
    description:
      'Agente encapsulador certificado NFPA 18A. Control rápido en incendios multiclase, baterías de ion litio, derrames de hidrocarburos, olores ofensivos y descontaminación industrial.',
    primaryCta: { label: 'Explorar F-500 EA', route: '/f-500-ea' },
    secondaryCta: { label: 'Solicitar cotización', route: '/contacto' },
    imageUrl: 'assets/images/editorial/hero-f500-action.jpg',
    imageAlt: 'Brigadista industrial controlando incendio de hidrocarburos con chorro encapsulador limpio',
    mobilePos: '74% 48%',
    highlightTag: 'Desempeño verificado',
    highlightDetail: '≈ 97 % menos humo y carcinógenos · 0 % PFAS',
  },
  {
    id: 'bonpet-localizada',
    eyebrow: 'Bonpet Systems d.o.o. · Eslovenia, UE',
    titlePrefix: 'Bonpet: ',
    titleAccent: 'protección localizada',
    titleSuffix: ' autónoma 24/7 sin falsas alarmas',
    description:
      'Solución europea base acuosa sin halones para tableros eléctricos (hasta 1.000 V), cuartos técnicos, cocinas, vehículos y maquinaria, con activación térmica automática o manual.',
    primaryCta: { label: 'Explorar Bonpet', route: '/bonpet' },
    secondaryCta: { label: 'Cotizar protección', route: '/contacto' },
    imageUrl: 'assets/images/editorial/hero-bonpet-localized.jpg',
    imageAlt: 'Cocina industrial en acero inoxidable con ampolla térmica de protección localizada autónoma',
    mobilePos: '76% 32%',
    highlightTag: 'Respuesta limpia',
    highlightDetail: 'Activación térmica 85 °C · 5 años sin mantenimiento en ampollas',
  },
];

@Component({
  selector: 'app-hero-slider',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Propuestas comerciales destacadas de COLPA"
    >
      <!-- Escenario fotográfico: fondo completo en escritorio, apilado 16:10 arriba en móvil (<= 767px) -->
      <div class="hero-carousel__stage" aria-hidden="true">
        @for (s of slides; track s.id; let idx = $index) {
          <div
            class="hero-carousel__bg-layer"
            [class.hero-carousel__bg-layer--active]="activeIndex() === idx"
          >
            <img
              [src]="s.imageUrl"
              [alt]="s.imageAlt"
              class="hero-carousel__bg-img"
              [style.--slide-mobile-pos]="s.mobilePos"
              [attr.loading]="idx === 0 ? 'eager' : 'lazy'"
            />
          </div>
        }
      </div>

      <!-- Overlay luminoso y direccional (protege contraste del texto sin apagar la foto) -->
      <div class="hero-carousel__overlay" aria-hidden="true"></div>

      <div class="site-container hero-carousel__grid">
        @let slide = slides[activeIndex()];

        @for (s of [slide]; track s.id) {
          <div class="hero-carousel__copy">
            <span class="hero-pill">
              <app-icon name="leaf" [size]="14" />
              <span>{{ s.eyebrow }}</span>
            </span>

            <h1 class="hero-carousel__title">
              {{ s.titlePrefix }}<span class="hero-carousel__accent">{{ s.titleAccent }}</span>{{ s.titleSuffix }}
            </h1>

            <p class="hero-carousel__desc">{{ s.description }}</p>

            <div class="hero-carousel__actions">
              <a [routerLink]="s.primaryCta.route" class="btn btn--pill btn--gold">
                <span>{{ s.primaryCta.label }}</span>
                <app-icon name="arrow-right" [size]="15" />
              </a>
              <a [routerLink]="s.secondaryCta.route" class="btn btn--pill btn--outline-white">
                <span>{{ s.secondaryCta.label }}</span>
              </a>
            </div>
          </div>
        }

        <!-- Panel contextual inferior-derecho discreto -->
        <div class="hero-carousel__aside">
          <div class="hero-highlight-card">
            <span class="hero-highlight-card__tag">{{ slide.highlightTag }}</span>
            <p class="hero-highlight-card__text">{{ slide.highlightDetail }}</p>
          </div>

          <div class="hero-controls" aria-label="Controles del carrusel">
            <button
              type="button"
              class="hero-ctrl-btn"
              (click)="prevSlide()"
              aria-label="Diapositiva anterior"
            >
              <app-icon name="chevron-right" [size]="16" class="flip-x" />
            </button>

            <div class="hero-dots" role="tablist" aria-label="Seleccionar diapositiva">
              @for (s of slides; track s.id; let idx = $index) {
                <button
                  type="button"
                  role="tab"
                  class="hero-dot"
                  [class.hero-dot--active]="activeIndex() === idx"
                  [attr.aria-selected]="activeIndex() === idx"
                  [attr.aria-label]="'Ir a diapositiva ' + (idx + 1) + ': ' + s.eyebrow"
                  (click)="goToSlide(idx)"
                ></button>
              }
            </div>

            <button
              type="button"
              class="hero-ctrl-btn"
              (click)="nextSlide()"
              aria-label="Diapositiva siguiente"
            >
              <app-icon name="chevron-right" [size]="16" />
            </button>

            <button
              type="button"
              class="hero-ctrl-btn hero-ctrl-btn--pause"
              [attr.aria-pressed]="paused()"
              [attr.aria-label]="paused() ? 'Reanudar reproducción automática' : 'Pausar reproducción automática'"
              (click)="togglePause()"
            >
              <span>{{ paused() ? 'Reanudar' : 'Pausar' }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Franja de respaldo corporativo alineada a la misma retícula -->
      <div class="hero-trust-bar">
        <div class="site-container hero-trust-bar__grid">
          <div class="trust-item">
            <app-icon name="shield" [size]="17" class="trust-item__icon" />
            <span><strong>Protección multiclase</strong> — A, B, C, D, K, litio y paneles solares</span>
          </div>
          <div class="trust-item">
            <app-icon name="leaf" [size]="17" class="trust-item__icon" />
            <span><strong>Tecnologías limpias</strong> — 0 % flúor, libre de PFAS y sin halones</span>
          </div>
          <div class="trust-item">
            <app-icon name="users" [size]="17" class="trust-item__icon" />
            <span><strong>Respaldo integral</strong> — Diagnóstico, suministro, capacitación y soporte</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero-carousel {
        position: relative;
        overflow: hidden;
        background-color: var(--surface-forest);
        color: var(--color-white);
      }

      .hero-carousel__stage {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      .hero-carousel__bg-layer {
        position: absolute;
        inset: 0;
        opacity: 0;
        transition: opacity 0.8s ease;
        pointer-events: none;
      }

      .hero-carousel__bg-layer--active {
        opacity: 1;

        .hero-carousel__bg-img {
          animation: kenBurnsSubtle 9s ease-out forwards;
        }
      }

      .hero-carousel__bg-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 32%;
      }

      /* Degradado direccional más luminoso: texto legible a la izquierda, foto viva a la derecha */
      .hero-carousel__overlay {
        position: absolute;
        inset: 0;
        z-index: 1;
        background: linear-gradient(
          98deg,
          rgba(7, 36, 26, 0.88) 0%,
          rgba(7, 36, 26, 0.68) 44%,
          rgba(7, 36, 26, 0.24) 78%,
          rgba(7, 36, 26, 0.14) 100%
        );
      }

      .hero-carousel__grid {
        position: relative;
        z-index: 2;
        padding-block: clamp(3.5rem, 6vw, 5.75rem) clamp(2.75rem, 4.5vw, 4.25rem);
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-8);
        align-items: end;
        min-height: clamp(28rem, 56vh, 36rem);

        @media (min-width: 1024px) {
          grid-template-columns: 1.25fr 0.75fr;
        }
      }

      .hero-carousel__copy {
        max-width: 42rem;
        min-width: 0;
        animation: slideFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }

      .hero-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.35rem 0.9rem;
        border-radius: var(--radius-full);
        background-color: rgba(0, 153, 102, 0.32);
        border: 1px solid rgba(167, 243, 208, 0.5);
        color: #ecfdf5;
        font-size: var(--text-xs);
        font-weight: 600;
        letter-spacing: 0.04em;
        margin-bottom: var(--space-4);
      }

      .hero-carousel__title {
        font-family: var(--font-display);
        font-size: clamp(2rem, 3.6vw, 3.35rem);
        font-weight: 800;
        line-height: 1.12;
        letter-spacing: -0.025em;
        color: var(--color-white);
      }

      .hero-carousel__accent {
        color: var(--color-brand-gold);
      }

      .hero-carousel__desc {
        margin-top: var(--space-4);
        max-width: 38rem;
        font-size: clamp(0.95rem, 1.15vw, 1.06rem);
        line-height: 1.7;
        color: rgba(255, 255, 255, 0.92);
      }

      .hero-carousel__actions {
        margin-top: var(--space-7);
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-3);
      }

      .hero-carousel__aside {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--space-4);

        @media (min-width: 1024px) {
          align-items: flex-end;
        }
      }

      .hero-highlight-card {
        max-width: 22rem;
        padding: var(--space-4) var(--space-5);
        border-radius: var(--radius-xl);
        background-color: rgba(7, 30, 22, 0.68);
        border: 1px solid rgba(255, 255, 255, 0.24);
        backdrop-filter: blur(12px);
      }

      .hero-highlight-card__tag {
        display: block;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.09em;
        color: var(--color-brand-gold);
      }

      .hero-highlight-card__text {
        margin-top: 4px;
        font-size: var(--text-xs);
        line-height: 1.55;
        color: rgba(255, 255, 255, 0.94);
      }

      .hero-controls {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        padding: 0.4rem 0.55rem;
        border-radius: var(--radius-full);
        background-color: rgba(7, 30, 22, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.22);
        backdrop-filter: blur(10px);
      }

      .hero-ctrl-btn {
        width: 2rem;
        height: 2rem;
        border-radius: var(--radius-full);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--color-white);
        transition: background-color var(--transition-fast);

        &:hover {
          background-color: rgba(255, 255, 255, 0.18);
        }
      }

      .hero-ctrl-btn--pause {
        width: auto;
        padding-inline: 0.75rem;
        font-size: 11px;
        font-weight: 600;
        border-left: 1px solid rgba(255, 255, 255, 0.18);
        border-radius: 0 var(--radius-full) var(--radius-full) 0;
      }

      .flip-x {
        transform: rotate(180deg);
      }

      .hero-dots {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding-inline: 0.3rem;
      }

      .hero-dot {
        width: 0.55rem;
        height: 0.55rem;
        border-radius: var(--radius-full);
        background-color: rgba(255, 255, 255, 0.4);
        transition: all var(--transition-base);

        &:hover {
          background-color: rgba(255, 255, 255, 0.8);
        }
      }

      .hero-dot--active {
        width: 1.75rem;
        background: var(--gradient-brand);
      }

      .hero-trust-bar {
        position: relative;
        z-index: 2;
        background-color: rgba(6, 26, 20, 0.86);
        border-top: 1px solid rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(8px);
      }

      .hero-trust-bar__grid {
        padding-block: var(--space-4);
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-3);

        @media (min-width: 1024px) {
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
        }
      }

      .trust-item {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        font-size: 12.5px;
        color: rgba(255, 255, 255, 0.88);

        strong {
          color: var(--color-white);
        }
      }

      .trust-item__icon {
        color: var(--color-brand-gold);
      }

      /* Responsive móvil (<= 767px): foto integrada arriba con fundido vertical continuo hacia verde oscuro */
      @media (max-width: 767px) {
        .hero-carousel__stage {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: auto;
          height: 22rem;
          overflow: hidden;
        }

        .hero-carousel__bg-img {
          object-position: var(--slide-mobile-pos, center 25%);
        }

        .hero-carousel__overlay {
          top: 0;
          left: 0;
          right: 0;
          bottom: auto;
          height: 22.5rem;
          background: linear-gradient(
            180deg,
            rgba(8, 36, 27, 0.08) 0%,
            rgba(8, 36, 27, 0.16) 44%,
            rgba(8, 36, 27, 0.74) 76%,
            #08241b 96%,
            #08241b 100%
          );
        }

        .hero-carousel__grid {
          min-height: auto;
          padding-block: 12.5rem 2.25rem;
          gap: 1.25rem;
        }

        .hero-carousel__title {
          font-size: 1.7rem;
          line-height: 1.18;
        }

        .hero-carousel__desc {
          font-size: 0.92rem;
          margin-top: 0.75rem;
        }

        .hero-carousel__actions {
          margin-top: 1.25rem;
          width: 100%;

          .btn {
            width: 100%;
          }
        }

        .hero-highlight-card {
          max-width: 100%;
          width: 100%;
        }

        .hero-controls {
          width: calc(100% - 3.5rem);
          justify-content: space-between;
          padding-right: 0.5rem;
        }

        .hero-trust-bar__grid {
          padding-bottom: 1.5rem;
        }
      }
    `,
  ],
})
export class HeroSliderComponent implements OnInit, OnDestroy {
  protected readonly slides = HERO_SLIDES;
  protected readonly activeIndex = signal(0);
  protected readonly paused = signal(false);
  private intervalId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      this.paused.set(true);
      return;
    }
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  protected goToSlide(index: number): void {
    this.activeIndex.set(index);
    if (!this.paused()) {
      this.startAutoPlay();
    }
  }

  protected nextSlide(): void {
    this.activeIndex.update((i) => (i + 1) % this.slides.length);
    if (!this.paused()) {
      this.startAutoPlay();
    }
  }

  protected prevSlide(): void {
    this.activeIndex.update((i) => (i - 1 + this.slides.length) % this.slides.length);
    if (!this.paused()) {
      this.startAutoPlay();
    }
  }

  protected togglePause(): void {
    const next = !this.paused();
    this.paused.set(next);
    if (next) {
      this.stopAutoPlay();
    } else {
      this.startAutoPlay();
    }
  }

  private startAutoPlay(): void {
    this.stopAutoPlay();
    this.intervalId = setInterval(() => {
      this.activeIndex.update((i) => (i + 1) % this.slides.length);
    }, 6500);
  }

  private stopAutoPlay(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
