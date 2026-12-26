import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FaqAccordionComponent } from '../../sections/faq/faq-accordion/faq-accordion.component';
import { CtaBannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { PageTitleBarComponent } from '../../shared/components/page-title-bar/page-title-bar.component';

@Component({
  selector: 'app-preguntas-page',
  standalone: true,
  imports: [PageTitleBarComponent, FaqAccordionComponent, CtaBannerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-title-bar
      eyebrow="Soporte Técnico COLPA"
      title="Preguntas Comunes"
      subtitle="Respuestas claras y verificadas sobre F-500 EA, Bonpet, dosificaciones, mantenimiento y acompañamiento técnico."
    />
    <app-faq-accordion />
    <app-cta-banner
      title="¿Tiene un requerimiento técnico específico?"
      buttonLabel="Consultar con ingeniería"
    />
  `,
})
export class PreguntasPageComponent {}
