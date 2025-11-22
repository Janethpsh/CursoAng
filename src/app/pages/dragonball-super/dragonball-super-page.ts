import { Component, inject } from '@angular/core';
import { CharacterList } from '../../components/dragonball/character-list/character-list';
import { CharacterAdd } from '../../components/dragonball/character-add/character-add';
import { Character } from '../../interfaces/character.interface';
import { DragonballService } from '../../services/dragonball.service';

@Component({
  templateUrl: './dragonball-super-pages.html',
  selector: 'dragonball-super',
  standalone: true,
  imports: [CharacterList, CharacterAdd],
})
export class DragonballSuperPageComponent {
  public dragonballService = inject(DragonballService);
}
