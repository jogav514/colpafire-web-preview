import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../../../shared/components/icon/icon.component';

interface MobileUnitRow {
  label: string;
  nexo: string;
  axis: string;
}

@Component({
  selector: 'app-nexo-axis-section',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="nexo-axis" id="nexo-axis" aria-labelledby="nexo-axis-title">
      <div class="site-container">
        <div class="nexo-axis__head">
          <span class="section-eyebrow">Ficha técnica 2026 · F-500 EA</span>
          <h2 id="nexo-axis-title" class="section-heading">Soluciones móviles con F-500 EA</h2>
          <p class="section-lead">
            Equipos contra incendios de 250 galones / 1.000 litros para la atención inicial, el control y el
            enfriamiento de emergencias con fuego. Integran almacenamiento, bombeo, descarga y línea de ataque en un
            sistema autónomo.
          </p>
        </div>

        <div class="nexo-axis__showcase">
          <article class="nexo-axis__card">
            <div class="nexo-axis__media">
              <img
                src="assets/images/products/f500-nexo.png"
                alt="Equipo móvil contra incendios NEXO con F-500 EA de 250 galones sobre base móvil"
                loading="lazy"
              />
            </div>
            <div class="nexo-axis__caption">
              <span class="badge badge--green-soft">Base móvil · 250 gal / 1.000 L</span>
              <h3>NEXO, sobre base móvil</h3>
              <p>Equipo compacto y reubicable dentro de la instalación con montacargas o elevador manual.</p>
            </div>
          </article>

          <article class="nexo-axis__card">
            <div class="nexo-axis__media">
              <img
                src="assets/images/products/f500-axis.png"
                alt="Equipo móvil contra incendios AXIS con F-500 EA de 250 galones sobre remolque"
                loading="lazy"
              />
            </div>
            <div class="nexo-axis__caption">
              <span class="badge badge--orange-soft">Remolque · 250 gal / 1.000 L</span>
              <h3>AXIS, sobre remolque</h3>
              <p>Equipo para traslado externo con camioneta u otro vehículo compatible.</p>
            </div>
          </article>
        </div>

        <div class="tech-table-wrap">
          <table class="tech-table nexo-axis__table">
            <thead>
              <tr>
                <th>Especificación</th>
                <th>NEXO, sobre base móvil</th>
                <th>AXIS, sobre remolque</th>
              </tr>
            </thead>
            <tbody>
              @for (row of rows; track row.label) {
                <tr>
                  <td><strong>{{ row.label }}</strong></td>
                  <td>{{ row.nexo }}</td>
                  <td>{{ row.axis }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="nexo-axis__footer">
          <p class="nexo-axis__note">
            <app-icon name="info" [size]="16" />
            <span>
              Deben operarlos personas capacitadas. No reemplazan los sistemas fijos de protección contra incendios
              exigidos por la norma.
            </span>
          </p>
          <a routerLink="/contacto" class="btn btn--pill btn--primary">
            <span>Solicitar ficha de NEXO y AXIS</span>
            <app-icon name="arrow-right" [size]="15" />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .nexo-axis {
        padding-block: var(--space-14);
        background-color: var(--surface-subtle);
        border-top: 1px solid var(--border-default);
        border-bottom: 1px solid var(--border-default);
      }

      .nexo-axis__head {
        max-width: 48rem;
        margin-bottom: var(--space-8);
      }

      .nexo-axis__showcase {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-6);
        margin-bottom: var(--space-8);

        @media (min-width: 768px) {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .nexo-axis__card {
        border-radius: var(--radius-2xl);
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .nexo-axis__media {
        height: 16rem;
        padding: var(--space-5);
        background: linear-gradient(155deg, #eef6f1 0%, #e4efe8 100%);
        border-bottom: 1px solid var(--border-default);
        display: flex;
        align-items: center;
        justify-content: center;

        img {
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
          filter: drop-shadow(0 14px 20px rgba(8, 36, 27, 0.18));
        }
      }

      .nexo-axis__caption {
        padding: var(--space-5) var(--space-6);

        h3 {
          margin-top: var(--space-2);
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 800;
          color: var(--text-primary);
        }

        p {
          margin-top: var(--space-2);
          font-size: var(--text-sm);
          line-height: 1.6;
          color: var(--text-body);
        }
      }

      .nexo-axis__table th:first-child,
      .nexo-axis__table td:first-child {
        width: 24%;
      }

      .nexo-axis__footer {
        margin-top: var(--space-6);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-4);
      }

      .nexo-axis__note {
        display: inline-flex;
        align-items: flex-start;
        gap: var(--space-2);
        max-width: 44rem;
        font-size: var(--text-xs);
        color: var(--text-muted);
        line-height: 1.6;
      }
    `,
  ],
})
export class NexoAxisSectionComponent {
  protected readonly rows: MobileUnitRow[] = [
    {
      label: 'Descripción',
      nexo: 'Equipo compacto y reubicable dentro de la instalación con montacargas o elevador manual',
      axis: 'Equipo para traslado externo con camioneta u otro vehículo compatible',
    },
    {
      label: 'Uso recomendado',
      nexo: 'Plantas, bodegas, centros logísticos, estaciones de servicio y puntos de carga eléctrica',
      axis: 'Frentes de trabajo, áreas remotas, patios externos y proyectos con alta movilidad',
    },
    {
      label: 'Capacidad',
      nexo: '250 gal / 1.000 L',
      axis: '250 gal / 1.000 L',
    },
    {
      label: 'Dosificación propuesta',
      nexo: 'F-500 EA al 3 %, según el escenario de riesgo',
      axis: 'F-500 EA al 3 %, según el escenario de riesgo',
    },
    {
      label: 'Motobomba',
      nexo: '15 hp a gasolina, doble impulsor',
      axis: '15 hp a gasolina, doble impulsor',
    },
    {
      label: 'Línea de ataque',
      nexo: 'Manguera de 1" y 30 m; pistola de 5 a 40 gpm, chorro directo o niebla',
      axis: 'Manguera de 1" y 30 m; pistola de 5 a 40 gpm, chorro directo o niebla',
    },
    {
      label: 'Incluye además',
      nexo: 'Base apta para montacargas',
      axis: 'Patas estabilizadoras, luces, llanta de repuesto, gato nivelador y gancho de izado',
    },
  ];
}
