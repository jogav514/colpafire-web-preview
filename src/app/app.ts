import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MainLayoutComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  constructor() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        map(() => {
          let active = this.route;
          while (active.firstChild) {
            active = active.firstChild;
          }
          return active.snapshot.data;
        }),
        takeUntilDestroyed()
      )
      .subscribe((data) => {
        const description = data['description'] as string | undefined;
        const ogImage = (data['ogImage'] as string | undefined) || 'assets/images/editorial/hero-colpa-industrial.jpg';
        if (description) {
          this.meta.updateTag({ name: 'description', content: description });
          this.meta.updateTag({ property: 'og:description', content: description });
        }
        this.meta.updateTag({ property: 'og:title', content: this.title.getTitle() });
        this.meta.updateTag({ property: 'og:image', content: ogImage });
      });
  }
}
