import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SITE_CONFIG } from '../../core/config/site.config';
import { ContactFormComponent } from '../../shared/components/contact-form/contact-form.component';
import { AppIconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-contacto-page',
  standalone: true,
  imports: [ContactFormComponent, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Banner corporativo de conversión -->
    <section class="contact-hero bg-tech-grid">
      <div class="site-container contact-hero__inner">
        <div class="contact-hero__content">
          <span class="contact-hero__eyebrow">Atención Comercial y Técnica · Colombia</span>
          <h1 class="contact-hero__title">Hablemos sobre la protección de su operación</h1>
          <p class="contact-hero__sub">
            Evaluamos su tipo de riesgo, recomendamos la configuración adecuada con F-500 EA o Bonpet y acompañamos la implementación y capacitación de su equipo.
          </p>
        </div>
      </div>
    </section>

    <section class="contact-section">
      <div class="site-container contact-grid">
        <div class="contact-side">
          <div class="contact-info card-brand-outline">
            <span class="section-eyebrow">Contáctenos</span>
            <h2 class="contact-info__title">Contacto directo COLPA</h2>
            <p class="contact-info__desc">{{ config.contact.schedule }}</p>

            <ul class="contact-list">
              <li>
                <div class="contact-list__icon"><app-icon name="phone" [size]="18" /></div>
                <div>
                  <strong>Teléfono / WhatsApp</strong>
                  <a [href]="'tel:+' + config.contact.phoneRaw">{{ config.contact.phoneDisplay }}</a>
                </div>
              </li>
              <li>
                <div class="contact-list__icon"><app-icon name="mail" [size]="18" /></div>
                <div>
                  <strong>Correo</strong>
                  <a [href]="'mailto:' + config.contact.emailPrimary">{{ config.contact.emailPrimary }}</a>
                </div>
              </li>
              <li>
                <div class="contact-list__icon"><app-icon name="map-pin" [size]="18" /></div>
                <div>
                  <strong>Sede principal</strong>
                  <a [href]="config.contact.mapExternalUrl" target="_blank" rel="noopener noreferrer">
                    {{ config.contact.address }}
                  </a>
                </div>
              </li>
            </ul>

            <div class="contact-wa">
              <a
                [href]="config.contact.whatsappAdvisoryUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--pill btn--whatsapp"
              >
                <app-icon name="whatsapp" [size]="16" />
                <span>Chatear por WhatsApp ahora</span>
              </a>
            </div>
          </div>

          <div class="contact-steps">
            <h3 class="contact-steps__title">Cómo funciona nuestra asesoría</h3>
            <ol>
              <li><strong>1. Diagnóstico:</strong> Revisamos su riesgo, área y normativa aplicable.</li>
              <li><strong>2. Recomendación:</strong> Proponemos configuración óptima de F-500 EA o Bonpet.</li>
              <li><strong>3. Suministro y capacitación:</strong> Entregamos y acompañamos el uso seguro.</li>
            </ol>
          </div>
        </div>

        <div class="contact-form-wrap">
          <app-contact-form />
        </div>
      </div>

      <div class="site-container contact-map-wrap">
        <iframe
          [src]="mapUrl"
          title="Ubicación de COLPA Fire Innovation en La Estrella, Antioquia"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="contact-map"
        ></iframe>
      </div>
    </section>
  `,
  styles: [
    `
      .contact-hero {
        background-color: var(--surface-forest);
        color: var(--color-white);
        padding-block: var(--space-14);
      }

      .contact-map-wrap {
        margin-top: var(--space-10);
      }

      .contact-map {
        width: 100%;
        height: 20rem;
        border: 1px solid var(--border-default);
        border-radius: var(--radius-2xl);
        box-shadow: var(--shadow-sm);
      }

      .contact-hero__inner {
        position: relative;
        z-index: 2;
      }

      .contact-hero__content {
        max-width: 46rem;
      }

      .contact-hero__eyebrow {
        font-size: var(--text-xs);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-brand-gold);
      }

      .contact-hero__title {
        margin-top: var(--space-2);
        font-family: var(--font-display);
        font-size: 2rem;
        font-weight: 800;
        color: var(--color-white);

        @media (min-width: 768px) {
          font-size: 2.7rem;
        }
      }

      .contact-hero__sub {
        margin-top: var(--space-3);
        font-size: var(--text-base);
        line-height: 1.7;
        color: rgba(255, 255, 255, 0.86);
      }

      @media (max-width: 767px) {
        .contact-hero {
          padding-block: 2.25rem 2rem;
        }

        .contact-hero__title {
          font-size: 1.72rem;
          line-height: 1.2;
        }

        .contact-hero__sub {
          font-size: 0.92rem;
        }
      }

      .contact-section {
        padding-block: var(--space-14);
        background-color: var(--surface-subtle);
      }

      .contact-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-8);
        align-items: start;

        @media (min-width: 1024px) {
          grid-template-columns: 0.88fr 1.12fr;
        }
      }

      .contact-side {
        display: flex;
        flex-direction: column;
        gap: var(--space-5);
      }

      .contact-info {
        padding: var(--space-7);
      }

      .contact-info__title {
        margin-top: var(--space-2);
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .contact-info__desc {
        margin-top: 4px;
        font-size: var(--text-xs);
        color: var(--text-muted);
      }

      .contact-list {
        margin-top: var(--space-6);
        display: flex;
        flex-direction: column;
        gap: var(--space-4);

        li {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          font-size: var(--text-sm);
          color: var(--text-body);
        }

        strong {
          display: block;
          font-size: var(--text-xs);
          color: var(--text-primary);
        }

        a {
          display: block;
          &:hover {
            color: var(--color-brand-green);
          }
        }
      }

      .contact-list__alt {
        display: block;
        font-size: var(--text-xs);
        color: var(--text-muted);
      }

      .contact-list__icon {
        width: 2.4rem;
        height: 2.4rem;
        border-radius: var(--radius-lg);
        background: var(--gradient-brand-soft);
        color: var(--color-brand-green-dark);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .contact-wa {
        margin-top: var(--space-6);
      }

      .contact-steps {
        padding: var(--space-6);
        border-radius: var(--radius-xl);
        background-color: var(--surface-warm);
        border: 1px solid var(--border-default);

        ol {
          margin-top: var(--space-3);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          font-size: var(--text-xs);
          line-height: 1.6;
          color: var(--text-body);
        }
      }

      .contact-steps__title {
        font-family: var(--font-display);
        font-size: var(--text-base);
        font-weight: 800;
        color: var(--text-primary);
      }

      .contact-form-wrap {
        padding: var(--space-7);
        border-radius: var(--radius-2xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        box-shadow: var(--shadow-sm);
      }
    `,
  ],
})
export class ContactoPageComponent {
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly config = SITE_CONFIG;
  protected readonly mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    this.config.contact.mapEmbedUrl
  );
}
