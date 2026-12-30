import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrandsStripComponent } from '../../sections/home/brands-strip/brands-strip.component';
import { ContactAddressBandComponent } from '../../sections/home/contact-address-band/contact-address-band.component';
import { HeroSliderComponent } from '../../sections/home/hero-slider/hero-slider.component';
import { NewsBannerComponent } from '../../sections/home/news-banner/news-banner.component';
import { QuickAccessPillarsComponent } from '../../sections/home/quick-access-pillars/quick-access-pillars.component';
import { ApplicationsGridComponent } from '../../shared/components/applications-grid/applications-grid.component';
import { ClientsStripComponent } from '../../shared/components/clients-strip/clients-strip.component';
import { CtaBannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroSliderComponent,
    QuickAccessPillarsComponent,
    BrandsStripComponent,
    ClientsStripComponent,
    ApplicationsGridComponent,
    NewsBannerComponent,
    CtaBannerComponent,
    ContactAddressBandComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero-slider />
    <app-quick-access-pillars />
    <app-brands-strip />
    <app-clients-strip />
    <app-applications-grid variant="gradient" />
    <app-news-banner />
    <app-cta-banner />
    <app-contact-address-band />
  `,
})
export class HomePageComponent {}
