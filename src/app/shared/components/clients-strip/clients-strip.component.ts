import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ClientLogo {
  name: string;
  src: string;
}

@Component({
  selector: 'app-clients-strip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="clients-band" aria-labelledby="clients-band-title">
      <div class="site-container">
        <div class="clients-band__head">
          <span class="section-eyebrow">Confianza en Colombia</span>
          <h2 id="clients-band-title" class="section-heading">Algunos de nuestros clientes</h2>
        </div>

        <ul class="clients-grid">
          @for (client of clients; track client.src) {
            <li class="client-tile">
              <img [src]="client.src" [alt]="client.name" loading="lazy" decoding="async" />
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: [
    `
      .clients-band {
        padding-block: var(--space-14);
        background-color: var(--surface-subtle);
        border-top: 1px solid var(--border-default);
        border-bottom: 1px solid var(--border-default);
      }

      .clients-band__head {
        text-align: center;
        max-width: 40rem;
        margin: 0 auto var(--space-8);
      }

      .clients-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--space-4);

        @media (min-width: 640px) {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        @media (min-width: 1024px) {
          grid-template-columns: repeat(5, minmax(0, 1fr));
        }

        @media (min-width: 1280px) {
          grid-template-columns: repeat(6, minmax(0, 1fr));
        }
      }

      .client-tile {
        height: 5.5rem;
        padding: var(--space-3) var(--space-4);
        border-radius: var(--radius-xl);
        background: linear-gradient(160deg, #ffffff 0%, #f4f8f6 100%);
        border: 1px solid var(--border-default);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform var(--transition-fast), box-shadow var(--transition-fast);

        &:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-sm);
        }

        img {
          max-height: 3.3rem;
          max-width: 100%;
          object-fit: contain;
        }
      }
    `,
  ],
})
export class ClientsStripComponent {
  protected readonly clients: ClientLogo[] = [
    { name: 'Veolia', src: 'assets/images/clients/cliente-01.png' },
    { name: 'Incolma', src: 'assets/images/clients/cliente-02.png' },
    { name: 'Sealco', src: 'assets/images/clients/cliente-03.png' },
    { name: 'South32 Cerro Matoso', src: 'assets/images/clients/cliente-04.png' },
    { name: 'ProFlo', src: 'assets/images/clients/cliente-05.png' },
    { name: 'Sanimax', src: 'assets/images/clients/cliente-06.png' },
    { name: 'Puro Cuero', src: 'assets/images/clients/cliente-07.png' },
    { name: 'Progel', src: 'assets/images/clients/cliente-08.png' },
    { name: 'Hydraulic Systems', src: 'assets/images/clients/cliente-09.png' },
    { name: 'Refinal', src: 'assets/images/clients/cliente-10.png' },
    { name: 'Auteco', src: 'assets/images/clients/cliente-11.png' },
    { name: 'Vélez', src: 'assets/images/clients/cliente-12.png' },
    { name: 'AKT Motos', src: 'assets/images/clients/cliente-16.png' },
    { name: 'Foton', src: 'assets/images/clients/cliente-17.png' },
    { name: 'Dismerca', src: 'assets/images/clients/cliente-19.png' },
    { name: 'Cerrejón', src: 'assets/images/clients/cliente-20.png' },
    { name: 'Navitrans', src: 'assets/images/clients/cliente-21.png' },
    { name: 'MDO Movemos Vidas', src: 'assets/images/clients/cliente-22.png' },
    { name: 'International', src: 'assets/images/clients/cliente-23.png' },
    { name: 'Kärcher', src: 'assets/images/clients/cliente-24.png' },
    { name: 'SENA', src: 'assets/images/clients/cliente-25.png' },
    { name: 'Mapei', src: 'assets/images/clients/cliente-26.png' },
  ];
}
