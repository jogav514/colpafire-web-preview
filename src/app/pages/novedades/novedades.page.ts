import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NEWS_ARTICLES, NEWS_CATEGORIES, NewsArticle, NewsCategory } from '../../data/novedades.data';
import { CtaBannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { AppIconComponent } from '../../shared/components/icon/icon.component';
import { PageTitleBarComponent } from '../../shared/components/page-title-bar/page-title-bar.component';

@Component({
  selector: 'app-novedades-page',
  standalone: true,
  imports: [RouterLink, PageTitleBarComponent, CtaBannerComponent, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-title-bar
      eyebrow="Actualidad y Conocimiento COLPA"
      title="Novedades y Notas de Interés"
      subtitle="Artículos técnicos, actualizaciones normativas y guías prácticas sobre supresión sostenible de incendios, seguridad industrial y gestión ambiental."
    />

    <section class="news-section">
      <div class="site-container">
        <!-- Lector de artículo completo cuando el usuario selecciona una nota -->
        @if (selectedArticle(); as article) {
          <article class="article-reader card-brand-outline" id="lector-nota">
            <div class="article-reader__top">
              <button type="button" class="reader-back" (click)="closeArticle()">
                <app-icon name="chevron-right" [size]="15" class="flip-x" />
                <span>Volver a todas las novedades</span>
              </button>
              <span class="badge badge--green-soft">{{ article.category }}</span>
            </div>

            <div class="article-reader__grid">
              <div class="article-reader__media">
                <img [src]="article.imageUrl" [alt]="article.imageAlt" />
              </div>

              <div class="article-reader__body">
                <div class="news-meta">
                  <span>{{ article.dateLabel }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ article.readTime }}</span>
                </div>
                <h2 class="article-reader__title">{{ article.title }}</h2>
                <p class="article-reader__lead">{{ article.excerpt }}</p>

                <div class="article-reader__points">
                  <strong>Puntos clave</strong>
                  <ul>
                    @for (pt of article.keyPoints; track pt) {
                      <li>
                        <app-icon name="check-circle" [size]="15" class="ico-green" />
                        <span>{{ pt }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="article-reader__text">
                  @for (p of article.body; track p) {
                    <p>{{ p }}</p>
                  }
                </div>

                <div class="article-reader__actions">
                  <a [routerLink]="article.relatedRoute" class="btn btn--pill btn--primary">
                    <span>{{ article.relatedLabel }}</span>
                    <app-icon name="arrow-right" [size]="15" />
                  </a>
                  <a routerLink="/contacto" class="btn btn--pill btn--outline-brand">
                    <span>Solicitar asesoría</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        }

        <!-- Filtros por categoría -->
        <div class="news-toolbar">
          <div class="news-pills" role="tablist" aria-label="Filtrar novedades por categoría">
            @for (cat of categories; track cat) {
              <button
                type="button"
                role="tab"
                class="news-pill"
                [class.news-pill--active]="selectedCategory() === cat"
                [attr.aria-selected]="selectedCategory() === cat"
                (click)="selectedCategory.set(cat)"
              >
                {{ cat }}
              </button>
            }
          </div>
          <span class="news-count">{{ filteredArticles().length }} publicaciones</span>
        </div>

        <!-- Nota destacada (solo cuando está activo 'Todas' y no hay lector abierto) -->
        @if (selectedCategory() === 'Todas' && !selectedArticle() && featuredArticle(); as feat) {
          <article class="featured-card card-brand-outline card-elevate">
            <div class="featured-card__media">
              <img [src]="feat.imageUrl" [alt]="feat.imageAlt" loading="eager" />
              <span class="featured-card__tag">Destacada</span>
            </div>
            <div class="featured-card__body">
              <div class="news-meta">
                <span class="badge badge--green-soft">{{ feat.category }}</span>
                <span>{{ feat.dateLabel }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ feat.readTime }}</span>
              </div>
              <h2 class="featured-card__title">{{ feat.title }}</h2>
              <p class="featured-card__excerpt">{{ feat.excerpt }}</p>

              <ul class="featured-card__points">
                @for (pt of feat.keyPoints; track pt) {
                  <li>
                    <app-icon name="check" [size]="14" class="ico-green" />
                    <span>{{ pt }}</span>
                  </li>
                }
              </ul>

              <button type="button" class="btn btn--pill btn--primary" (click)="openArticle(feat)">
                <span>Leer nota completa</span>
                <app-icon name="arrow-right" [size]="15" />
              </button>
            </div>
          </article>
        }

        <!-- Grilla de tarjetas de novedades -->
        <div class="news-grid">
          @for (item of gridArticles(); track item.id) {
            <article class="news-card card-elevate">
              <div class="news-card__media">
                <img [src]="item.imageUrl" [alt]="item.imageAlt" loading="lazy" />
                <span class="news-card__cat">{{ item.category }}</span>
              </div>

              <div class="news-card__body">
                <div class="news-meta">
                  <span>{{ item.dateLabel }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ item.readTime }}</span>
                </div>
                <h3 class="news-card__title">{{ item.title }}</h3>
                <p class="news-card__excerpt">{{ item.excerpt }}</p>

                <button type="button" class="news-card__cta" (click)="openArticle(item)">
                  <span>Leer nota completa</span>
                  <app-icon name="arrow-right" [size]="14" />
                </button>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <app-cta-banner
      title="¿Quiere profundizar en alguno de estos temas con nuestro equipo técnico?"
      buttonLabel="Hablar con un especialista"
    />
  `,
  styles: [
    `
      .news-section {
        padding-block: var(--space-14);
        background-color: var(--surface-subtle);
      }

      .news-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-4);
        margin-bottom: var(--space-8);
      }

      .news-pills {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }

      .news-pill {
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

      .news-pill--active {
        background-color: var(--color-brand-green);
        border-color: var(--color-brand-green);
        color: var(--color-white);

        &:hover {
          color: var(--color-white);
        }
      }

      .news-count {
        font-size: var(--text-xs);
        font-weight: 600;
        color: var(--text-muted);
      }

      .news-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.45rem;
        font-size: 11.5px;
        font-weight: 500;
        color: var(--text-muted);
      }

      .ico-green {
        color: var(--color-brand-green);
        margin-top: 2px;
      }

      .flip-x {
        transform: rotate(180deg);
      }

      /* Nota destacada */
      .featured-card {
        display: grid;
        grid-template-columns: 1fr;
        overflow: hidden;
        margin-bottom: var(--space-8);

        @media (min-width: 1024px) {
          grid-template-columns: 1.05fr 0.95fr;
        }
      }

      .featured-card__media {
        position: relative;
        min-height: 16rem;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .featured-card__tag {
        position: absolute;
        top: var(--space-4);
        left: var(--space-4);
        padding: 0.28rem 0.8rem;
        border-radius: var(--radius-full);
        background: var(--gradient-gold-cta);
        color: var(--color-brand-black);
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }

      .featured-card__body {
        padding: var(--space-7);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: var(--space-3);
      }

      .featured-card__title {
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 800;
        line-height: 1.2;
        color: var(--text-primary);
      }

      .featured-card__excerpt {
        font-size: var(--text-sm);
        line-height: 1.7;
        color: var(--text-body);
      }

      .featured-card__points {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        font-size: var(--text-xs);
        color: var(--text-body);
        margin-bottom: var(--space-2);

        li {
          display: flex;
          align-items: flex-start;
          gap: 0.45rem;
        }
      }

      /* Grilla de tarjetas */
      .news-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-6);

        @media (min-width: 768px) {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 1024px) {
          grid-template-columns: repeat(3, 1fr);
        }
      }

      .news-card {
        border-radius: var(--radius-2xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .news-card__media {
        position: relative;
        aspect-ratio: 16 / 10;
        overflow: hidden;
        background-color: var(--surface-warm);

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
      }

      .news-card:hover .news-card__media img {
        transform: scale(1.04);
      }

      .news-card__cat {
        position: absolute;
        left: var(--space-3);
        bottom: var(--space-3);
        padding: 0.24rem 0.7rem;
        border-radius: var(--radius-full);
        background-color: rgba(8, 36, 27, 0.86);
        color: var(--color-white);
        font-size: 11px;
        font-weight: 600;
        backdrop-filter: blur(4px);
      }

      .news-card__body {
        padding: var(--space-6);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex: 1;
      }

      .news-card__title {
        margin-top: var(--space-2);
        font-family: var(--font-display);
        font-size: var(--text-lg);
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-primary);
      }

      .news-card__excerpt {
        margin-top: var(--space-2);
        font-size: var(--text-xs);
        line-height: 1.65;
        color: var(--text-body);
      }

      .news-card__cta {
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

      /* Lector de nota completa */
      .article-reader {
        padding: var(--space-7);
        margin-bottom: var(--space-10);
      }

      .article-reader__top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
        margin-bottom: var(--space-5);
      }

      .reader-back {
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

      .article-reader__grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-7);
        align-items: start;

        @media (min-width: 1024px) {
          grid-template-columns: 0.9fr 1.1fr;
        }
      }

      .article-reader__media img {
        width: 100%;
        aspect-ratio: 16 / 10;
        object-fit: cover;
        border-radius: var(--radius-xl);
      }

      .article-reader__title {
        margin-top: var(--space-2);
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .article-reader__lead {
        margin-top: var(--space-3);
        font-size: var(--text-base);
        font-weight: 500;
        line-height: 1.65;
        color: var(--text-primary);
      }

      .article-reader__points {
        margin-top: var(--space-5);
        padding: var(--space-4) var(--space-5);
        border-radius: var(--radius-xl);
        background-color: var(--color-brand-green-soft);
        border: 1px solid var(--color-brand-green-border);

        strong {
          display: block;
          font-size: var(--text-xs);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--color-brand-green-darker);
          margin-bottom: var(--space-2);
        }

        ul {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          font-size: var(--text-xs);
          color: var(--text-body);
        }

        li {
          display: flex;
          align-items: flex-start;
          gap: 0.45rem;
        }
      }

      .article-reader__text {
        margin-top: var(--space-5);
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
        font-size: var(--text-sm);
        line-height: 1.75;
        color: var(--text-body);
      }

      .article-reader__actions {
        margin-top: var(--space-6);
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-3);
      }
    `,
  ],
})
export class NovedadesPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  protected readonly categories = NEWS_CATEGORIES;
  protected readonly selectedCategory = signal<NewsCategory>('Todas');
  protected readonly selectedArticle = signal<NewsArticle | null>(null);

  protected readonly featuredArticle = computed(
    () => NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0]
  );

  protected readonly filteredArticles = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'Todas') return NEWS_ARTICLES;
    return NEWS_ARTICLES.filter((a) => a.category === cat);
  });

  protected readonly gridArticles = computed(() => {
    const list = this.filteredArticles();
    const active = this.selectedArticle();
    if (active) {
      return list.filter((a) => a.id !== active.id);
    }
    if (this.selectedCategory() === 'Todas') {
      const feat = this.featuredArticle();
      return list.filter((a) => a.id !== feat.id);
    }
    return list;
  });

  ngOnInit(): void {
    const slug = this.route.snapshot.queryParamMap.get('nota');
    if (slug) {
      const found = NEWS_ARTICLES.find((a) => a.slug === slug);
      if (found) {
        this.selectedArticle.set(found);
      }
    }
  }

  protected openArticle(article: NewsArticle): void {
    this.selectedArticle.set(article);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  protected closeArticle(): void {
    this.selectedArticle.set(null);
  }
}
