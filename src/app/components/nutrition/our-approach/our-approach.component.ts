import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { FooterComponent } from "../../footer/footer.component";
import { InfoComponent } from '../../info/info.component';

@Component({
  selector: 'app-our-approach',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent],
  templateUrl: './our-approach.component.html',
  styleUrl: './our-approach.component.scss'
})
export class OurApproachComponent {

}
