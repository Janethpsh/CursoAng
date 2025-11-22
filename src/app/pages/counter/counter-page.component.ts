import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

@Component({
  templateUrl: './counter-page.component.html',
  // Agregamos esto para usar la importación fantasma y mejorar rendimiento:
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    button {
      padding: 5px;
      margin: 5px;
      width: 75px;
    }
  `,
})
export class CounterPageComponent {

  counter = 10;
  counterSignal = signal(10);

  constructor() {}

  increaseBy(value: number) {
    this.counter += value;
    // Esta sintaxis es perfecta:
    this.counterSignal.update((current) => current + value);
  }

  resetCounter() {
    this.counter = 10;        // Cambiado a 10 para coincidir con el inicio
    this.counterSignal.set(10);
  }
}
