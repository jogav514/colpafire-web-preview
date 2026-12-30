import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../core/config/site.config';
import { PageTitleBarComponent } from '../../shared/components/page-title-bar/page-title-bar.component';

@Component({
  selector: 'app-politica-datos-page',
  standalone: true,
  imports: [RouterLink, PageTitleBarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-title-bar
      eyebrow="Cumplimiento Legal · Colombia"
      title="Política de Tratamiento de Datos Personales"
      subtitle="Lineamientos de privacidad y protección de datos personales de COLPA Fire Innovation S.A.S. conforme a la Ley 1581 de 2012 y sus decretos reglamentarios."
    />

    <section class="legal-section">
      <div class="site-container-narrow legal-card">
        <h2>1. Responsable del tratamiento</h2>
        <p>
          <strong>{{ config.brand.legalName }}</strong>, identificada con NIT
          <strong>{{ config.brand.nit }}</strong>, con domicilio principal en
          <strong>{{ config.contact.address }}</strong>, correo electrónico
          <a [href]="'mailto:' + config.contact.emailPrimary">{{ config.contact.emailPrimary }}</a> y línea de atención
          <strong>{{ config.contact.phoneDisplay }}</strong>, actúa como Responsable del tratamiento de los datos
          personales suministrados a través de este sitio web y sus canales comerciales y técnicos.
        </p>

        <h2>2. Finalidad del tratamiento</h2>
        <p>Los datos personales recolectados se utilizan exclusivamente para:</p>
        <ul>
          <li>Atender solicitudes de información, asesoría técnica, cotizaciones y soporte posventa sobre el portafolio F-500 EA y Bonpet.</li>
          <li>Gestionar la relación comercial, precontractual o contractual con clientes, aliados y proveedores.</li>
          <li>Enviar documentación técnica solicitada (fichas técnicas, hojas de seguridad o certificados) y coordinar visitas o capacitaciones.</li>
          <li>Dar cumplimiento a obligaciones legales, contables y regulatorias aplicables en Colombia.</li>
        </ul>

        <h2>3. Derechos de los titulares (Ley 1581 de 2012)</h2>
        <p>Como titular de los datos personales, usted tiene derecho en todo momento a:</p>
        <ul>
          <li>Conocer, actualizar y rectificar sus datos personales frente a {{ config.brand.legalName }}.</li>
          <li>Solicitar prueba de la autorización otorgada para el tratamiento de sus datos.</li>
          <li>Ser informado, previa solicitud, respecto del uso que se ha dado a sus datos personales.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la normativa vigente.</li>
          <li>Revocar la autorización y/o solicitar la supresión del dato cuando no exista un deber legal o contractual que impida su eliminación.</li>
        </ul>

        <h2>4. Procedimiento para consultas y reclamos</h2>
        <p>
          Para ejercer sus derechos de acceso, actualización, rectificación o supresión de datos personales, puede
          enviar su solicitud al correo electrónico
          <a [href]="'mailto:' + config.contact.emailPrimary">{{ config.contact.emailPrimary }}</a> indicando nombre
          completo, documento de identidad, datos de contacto y la descripción clara de su petición. Las consultas y
          reclamos serán atendidos dentro de los términos establecidos por la Ley 1581 de 2012.
        </p>

        <h2>5. Seguridad y vigencia</h2>
        <p>
          {{ config.brand.legalName }} aplica medidas técnicas, humanas y administrativas razonables para proteger la
          confidencialidad e integridad de la información personal. Esta política rige a partir de su publicación y
          permanecerá vigente mientras existan las finalidades que justifican el tratamiento.
        </p>

        <div class="legal-actions">
          <a routerLink="/contacto" class="btn btn--sm btn--primary">Volver a Contáctenos</a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .legal-section {
        padding-block: var(--space-14);
        background-color: var(--surface-subtle);
      }

      .legal-card {
        background-color: var(--color-white);
        border: 1px solid var(--border-default);
        border-radius: var(--radius-2xl);
        padding: var(--space-8);
        box-shadow: var(--shadow-sm);

        h2 {
          margin-top: var(--space-6);
          font-family: var(--font-display);
          font-size: var(--text-xl);
          font-weight: 800;
          color: var(--text-primary);

          &:first-child {
            margin-top: 0;
          }
        }

        p,
        li {
          margin-top: var(--space-3);
          font-size: var(--text-sm);
          line-height: 1.75;
          color: var(--text-body);
        }

        ul {
          padding-left: 1.25rem;
          list-style: disc;
        }

        a {
          color: var(--color-brand-green-darker);
          font-weight: 600;

          &:hover {
            text-decoration: underline;
          }
        }
      }

      .legal-actions {
        margin-top: var(--space-8);
        padding-top: var(--space-5);
        border-top: 1px solid var(--border-default);
      }
    `,
  ],
})
export class PoliticaDatosPageComponent {
  protected readonly config = SITE_CONFIG;
}
