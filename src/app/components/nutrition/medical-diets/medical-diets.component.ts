import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { FooterComponent } from "../../footer/footer.component";
import { InfoComponent } from '../../info/info.component';

@Component({
  selector: 'app-medical-diets',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent],
  templateUrl: './medical-diets.component.html',
  styleUrl: './medical-diets.component.scss'
})
export class MedicalDietsComponent {

}
