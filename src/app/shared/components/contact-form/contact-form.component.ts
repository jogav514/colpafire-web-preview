import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { AppIconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cf-wrapper">
      <div class="cf-header">
        <span class="section-eyebrow section-eyebrow--orange">Asesoría y cotización</span>
        <h3 class="cf-title">Cuéntenos sobre su riesgo o proyecto</h3>
        <p class="cf-subtitle">
          Complete los datos para preparar su solicitud técnica y enviarla directamente por WhatsApp o correo electrónico.
        </p>
      </div>

      <form [formGroup]="form" (ngSubmit)="onPrepareRequest()" novalidate class="cf-form">
        <div class="cf-row">
          <div class="form-field">
            <label for="cf-name" class="form-label">Nombre completo *</label>
            <input
              id="cf-name"
              type="text"
              formControlName="name"
              class="form-control"
              placeholder="Ej. Carlos Ramírez"
              [attr.aria-invalid]="isInvalid('name')"
            />
            @if (isInvalid('name')) {
              <span class="cf-error">Ingrese su nombre para identificar la solicitud.</span>
            }
          </div>

          <div class="form-field">
            <label for="cf-company" class="form-label">Empresa / Organización</label>
            <input
              id="cf-company"
              type="text"
              formControlName="company"
              class="form-control"
              placeholder="Ej. Planta Industrial S.A.S."
            />
          </div>
        </div>

        <div class="cf-row">
          <div class="form-field">
            <label for="cf-email" class="form-label">Correo electrónico *</label>
            <input
              id="cf-email"
              type="email"
              formControlName="email"
              class="form-control"
              placeholder="nombre@empresa.com"
              [attr.aria-invalid]="isInvalid('email')"
            />
            @if (isInvalid('email')) {
              <span class="cf-error">Ingrese un correo electrónico válido.</span>
            }
          </div>

          <div class="form-field">
            <label for="cf-phone" class="form-label">Teléfono / WhatsApp *</label>
            <input
              id="cf-phone"
              type="tel"
              formControlName="phone"
              class="form-control"
              placeholder="Ej. 300 000 00 00"
              [attr.aria-invalid]="isInvalid('phone')"
            />
            @if (isInvalid('phone')) {
              <span class="cf-error">Ingrese un número de contacto.</span>
            }
          </div>
        </div>

        <div class="cf-row">
          <div class="form-field">
            <label for="cf-city" class="form-label">Ciudad *</label>
            <input
              id="cf-city"
              type="text"
              formControlName="city"
              class="form-control"
              placeholder="Ej. Medellín, Bogotá, Cali"
              [attr.aria-invalid]="isInvalid('city')"
            />
            @if (isInvalid('city')) {
              <span class="cf-error">Ingrese la ciudad de su operación.</span>
            }
          </div>

          <div class="form-field">
            <label for="cf-sector" class="form-label">Sector operativo</label>
            <input
              id="cf-sector"
              type="text"
              formControlName="sector"
              class="form-control"
              placeholder="Ej. Energía, Manufactura, Tableros eléctricos"
            />
          </div>
        </div>

        <div class="form-field">
          <label for="cf-solution" class="form-label">Línea de interés *</label>
          <select id="cf-solution" formControlName="solution" class="form-control">
            <option value="F-500 EA — Protección contra incendios">F-500 EA — Protección contra incendios</option>
            <option value="F-500 EA — Soluciones ambientales / derrames / olores">F-500 EA — Soluciones ambientales / derrames / olores</option>
            <option value="F-500 EA — Descontaminación y limpieza industrial">F-500 EA — Descontaminación y limpieza industrial</option>
            <option value="Bonpet — Ampollas / Sistemas automáticos B6-B12">Bonpet — Ampollas / Sistemas automáticos B6-B12</option>
            <option value="Bonpet — Extintores BFE / Granada manual">Bonpet — Extintores BFE / Granada manual</option>
            <option value="Asesoría técnica integral / Capacitación">Asesoría técnica integral / Capacitación</option>
          </select>
        </div>

        <div class="form-field">
          <label for="cf-message" class="form-label">Descripción del riesgo o requerimiento *</label>
          <textarea
            id="cf-message"
            rows="4"
            formControlName="message"
            class="form-control"
            placeholder="Indique área a proteger, tipo de riesgo (litio, hidrocarburos, tableros, cocinas, olores) o volúmenes estimados..."
            [attr.aria-invalid]="isInvalid('message')"
          ></textarea>
          @if (isInvalid('message')) {
            <span class="cf-error">Describa brevemente su necesidad (mínimo 10 caracteres).</span>
          }
        </div>

        <div class="form-field">
          <label class="cf-consent">
            <input type="checkbox" formControlName="dataConsent" [attr.aria-invalid]="isInvalid('dataConsent')" />
            <span>
              Autorizo el tratamiento de mis datos personales conforme a la Ley 1581 de 2012 y la
              <a routerLink="/politica-de-datos" target="_blank" rel="noopener">Política de Tratamiento de Datos</a>
              de COLPA Fire Innovation S.A.S. *
            </span>
          </label>
          @if (isInvalid('dataConsent')) {
            <span class="cf-error">Debe autorizar el tratamiento de datos personales para continuar.</span>
          }
        </div>

        <div class="cf-submit-row">
          <button type="submit" class="btn btn--pill btn--primary">
            <span>Enviar solicitud</span>
            <app-icon name="arrow-right" [size]="15" />
          </button>
        </div>
      </form>

      @if (preparedLinks(); as links) {
        <div class="cf-ready" role="status" aria-live="polite">
          <div class="cf-ready__head">
            <app-icon name="check-circle" [size]="20" class="cf-ready__icon" />
            <div>
              <strong>Solicitud estructurada correctamente</strong>
              <p>Elija su canal preferido para enviarla ahora mismo con todos los datos prellenados:</p>
            </div>
          </div>
          <div class="cf-ready__actions">
            <a [href]="links.whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--whatsapp">
              <app-icon name="whatsapp" [size]="15" />
              <span>Enviar por WhatsApp</span>
            </a>
            <a [href]="links.mailtoUrl" class="btn btn--sm btn--outline-brand">
              <app-icon name="mail" [size]="15" />
              <span>Abrir en correo ({{ config.contact.emailPrimary }})</span>
            </a>
          </div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .cf-wrapper {
        display: flex;
        flex-direction: column;
        gap: var(--space-5);
      }

      .cf-title {
        margin-top: var(--space-1);
        font-family: var(--font-display);
        font-size: var(--text-2xl);
        font-weight: 800;
        color: var(--text-primary);
      }

      .cf-subtitle {
        margin-top: var(--space-1);
        font-size: var(--text-sm);
        color: var(--text-body);
        line-height: 1.6;
      }

      .cf-form {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .cf-row {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-4);

        @media (min-width: 640px) {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .cf-error {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--color-brand-orange);
      }

      .cf-submit-row {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--space-2);
        padding-top: var(--space-2);
      }

      .cf-note {
        font-size: 11.5px;
        color: var(--text-muted);
      }

      .cf-ready {
        padding: var(--space-5);
        border-radius: var(--radius-xl);
        background-color: var(--color-brand-green-soft);
        border: 1px solid var(--color-brand-green-border);
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .cf-ready__head {
        display: flex;
        align-items: flex-start;
        gap: var(--space-3);

        strong {
          display: block;
          font-size: var(--text-sm);
          color: var(--color-brand-green-darker);
        }

        p {
          font-size: var(--text-xs);
          color: var(--text-body);
          margin-top: 2px;
        }
      }

      .cf-ready__icon {
        color: var(--color-brand-green);
        margin-top: 2px;
      }

      .cf-ready__actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-3);
      }

      .cf-consent {
        display: flex;
        align-items: flex-start;
        gap: var(--space-2);
        font-size: var(--text-xs);
        line-height: 1.55;
        color: var(--text-body);
        cursor: pointer;

        input {
          margin-top: 0.2rem;
          flex-shrink: 0;
          accent-color: var(--color-brand-green-darker);
        }

        a {
          color: var(--color-brand-green-darker);
          font-weight: 600;
          text-decoration: underline;
        }
      }
    `,
  ],
})
export class ContactFormComponent {
  protected readonly config = SITE_CONFIG;
  protected readonly preparedLinks = signal<{ whatsappUrl: string; mailtoUrl: string } | null>(null);
  private readonly fb = new FormBuilder();

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(7)]],
    city: ['', [Validators.required, Validators.minLength(2)]],
    solution: ['F-500 EA — Protección contra incendios', Validators.required],
    sector: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
    dataConsent: [false, [Validators.requiredTrue]],
  });

  protected isInvalid(controlName: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  protected onPrepareRequest(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.preparedLinks.set(null);
      return;
    }

    const v = this.form.getRawValue();
    const lines = [
      'Hola equipo COLPA, solicito asesoría técnica:',
      `Nombre: ${v.name}`,
      v.company ? `Empresa: ${v.company}` : '',
      `Ciudad: ${v.city}`,
      `Correo: ${v.email}`,
      `Teléfono: ${v.phone}`,
      `Línea de interés: ${v.solution}`,
      v.sector ? `Sector: ${v.sector}` : '',
      `Detalle: ${v.message}`,
    ].filter(Boolean);

    const body = lines.join('\n');
    const subject = `Solicitud de asesoría COLPA — ${v.solution}`;

    this.preparedLinks.set({
      whatsappUrl: `https://wa.me/${this.config.contact.phoneRaw}?text=${encodeURIComponent(body)}`,
      mailtoUrl: `mailto:${this.config.contact.emailPrimary}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    });
  }
}
