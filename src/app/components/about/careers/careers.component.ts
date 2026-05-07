import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { FooterComponent } from "../../footer/footer.component";
import { InfoComponent } from '../../info/info.component';

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent],
  templateUrl: './careers.component.html',
  styleUrl: './careers.component.scss'
})
export class CareersComponent {

}
