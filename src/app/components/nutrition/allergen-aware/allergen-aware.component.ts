import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { FooterComponent } from "../../footer/footer.component";
import { InfoComponent } from '../../info/info.component';

@Component({
  selector: 'app-allergen-aware',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent],
  templateUrl: './allergen-aware.component.html',
  styleUrl: './allergen-aware.component.scss'
})
export class AllergenAwareComponent {

}
