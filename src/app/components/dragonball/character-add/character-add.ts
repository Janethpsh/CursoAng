import { Component, signal, output } from '@angular/core';
import { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-add',
  templateUrl: './character-add.html',
  standalone: true,
})
export class CharacterAdd {
  newCharacter = output<Character>();

  name = signal('');
  power = signal(0);

  newChar= output<Character>();

  addCharacter() {
    if (!this.name() || this.power() <= 0) {
      return;
    }

    const newChar: Character = {
      id: Math.floor(Math.random() * 1000),
      name: this.name(),
      power: this.power(),
    };

    this.newCharacter.emit(newChar);
    this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}
