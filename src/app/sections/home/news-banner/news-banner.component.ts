import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NEWS_ARTICLES } from '../../../data/novedades.data';
import { AppIconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-news-banner',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="news-banner" aria-label="Novedades y notas de interés">
      <div class="site-container">
        <div class="news-banner__header">
          <div>
            <span class="section-eyebrow section-eyebrow--orange">Actualidad y notas de interés</span>
            <h2 class="section-heading">Novedades, guías y tendencias en protección</h2>
            <p class="news-banner__lead">
              Compartimos contenido técnico, actualizaciones normativas y recomendaciones prácticas para la gestión segura de riesgos.
            </p>
          </div>
          <a routerLink="/novedades" class="btn btn--pill btn--outline-brand">
            <span>Ver todas las novedades</span>
            <app-icon name="arrow-right" [size]="15" />
          </a>
        </div>

        <div class="news-banner__grid">
          @for (item of previewArticles; track item.id) {
            <article class="home-news-card card-elevate">
              <a
                routerLink="/novedades"
                [queryParams]="{ nota: item.slug }"
                class="home-news-card__media"
                [attr.aria-label]="'Leer nota: ' + item.title"
              >
                <img [src]="item.imageUrl" [alt]="item.imageAlt" loading="lazy" />
                <span class="home-news-card__cat">{{ item.category }}</span>
              </a>

              <div class="home-news-card__body">
                <div class="home-news-card__meta">
                  <span>{{ item.dateLabel }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ item.readTime }}</span>
                </div>
                <h3 class="home-news-card__title">
                  <a routerLink="/novedades" [queryParams]="{ nota: item.slug }">
                    {{ item.title }}
                  </a>
                </h3>
                <p class="home-news-card__excerpt">{{ item.excerpt }}</p>

                <a
                  routerLink="/novedades"
                  [queryParams]="{ nota: item.slug }"
                  class="home-news-card__link"
                >
                  <span>Leer nota</span>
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
      .news-banner {
        padding-block: var(--space-16);
        background-color: var(--surface-warm);
        border-top: 1px solid var(--border-default);
        border-bottom: 1px solid var(--border-default);
      }

      .news-banner__header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: var(--space-5);
        margin-bottom: var(--space-10);
      }

      .news-banner__lead {
        margin-top: var(--space-2);
        max-width: 40rem;
        font-size: var(--text-sm);
        line-height: 1.65;
        color: var(--text-body);
      }

      .news-banner__grid {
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

      .home-news-card {
        border-radius: var(--radius-2xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .home-news-card__media {
        position: relative;
        display: block;
        aspect-ratio: 16 / 10;
        overflow: hidden;
        background-color: var(--surface-subtle);

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
      }

      .home-news-card:hover .home-news-card__media img {
        transform: scale(1.04);
      }

      .home-news-card__cat {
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

      .home-news-card__body {
        padding: var(--space-6);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex: 1;
      }

      .home-news-card__meta {
        display: flex;
        align-items: center;
        gap: 0.45rem;
        font-size: 11.5px;
        color: var(--text-muted);
      }

      .home-news-card__title {
        margin-top: var(--space-2);
        font-family: var(--font-display);
        font-size: var(--text-lg);
        font-weight: 800;
        line-height: 1.3;
        color: var(--text-primary);

        a:hover {
          color: var(--color-brand-green-dark);
        }
      }

      .home-news-card__excerpt {
        margin-top: var(--space-2);
        font-size: var(--text-xs);
        line-height: 1.65;
        color: var(--text-body);
      }

      .home-news-card__link {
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
export class NewsBannerComponent {
  protected readonly previewArticles = NEWS_ARTICLES.slice(0, 3);
}
