import { Component, signal, WritableSignal } from '@angular/core';

interface Character{
  id: number;
  name: string;
  power: number;
}


@Component({
  templateUrl: "./dragonball-pages.html",
})

export class DragonballPageComponent {
  name: WritableSignal<string> = signal('');
  power: WritableSignal<number> = signal(0);

  characters: WritableSignal<Character[]> = signal([
    { id: 1, name: 'Goku', power: 9001 },
    //{ id: 2, name: 'Vegeta', power: 8000 },
    //{ id: 3, name: 'Piccolo', power: 3000 },
    //{ id: 5, name: 'Yamcha', power: 500 },
    //{ id: 6, name: 'Gohan', power: 1000 },
  ]);

  addCharacter() {
    // validar entrada: nombre no vacío y power mayor que 0
    if (!this.name() || this.power() <= 0) {
      return;
    }

    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power(),
    };

    // añadir usando update() del WritableSignal
    this.characters.update(list => [...list, newCharacter]);
    this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}

