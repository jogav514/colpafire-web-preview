import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly visible = signal(false);
  readonly message = signal(
    '¡Mensaje enviado! Un asesor técnico se comunicará con usted pronto.'
  );

  private timerId: ReturnType<typeof setTimeout> | null = null;

  show(customMessage?: string, durationMs = 3500): void {
    if (customMessage) {
      this.message.set(customMessage);
    }
    this.visible.set(true);

    if (this.timerId) {
      clearTimeout(this.timerId);
    }

    this.timerId = setTimeout(() => {
      this.visible.set(false);
      this.timerId = null;
    }, durationMs);
  }

  hide(): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.visible.set(false);
  }
}
