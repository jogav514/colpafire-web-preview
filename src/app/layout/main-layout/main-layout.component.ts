import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { ToastComponent } from '../toast/toast.component';
import { TopBarComponent } from '../top-bar/top-bar.component';
import { WhatsappButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    TopBarComponent,
    HeaderComponent,
    FooterComponent,
    WhatsappButtonComponent,
    ToastComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="shell">
      <a class="skip-link" href="#main-content">Saltar al contenido principal</a>
      <app-top-bar />
      <app-header />
      <main id="main-content" class="shell__main">
        <router-outlet />
      </main>
      <app-footer />
      <app-whatsapp-button />
      <app-toast />
    </div>
  `,
  styles: [
    `
      .shell {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }

      .shell__main {
        flex: 1 0 auto;
        display: flex;
        flex-direction: column;
      }
    `,
  ],
})
export class MainLayoutComponent {}
