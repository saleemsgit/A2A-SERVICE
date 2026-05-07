import { Component } from '@angular/core';
import { CardComponent } from '../card/card.component';
import { HeroComponent } from '../hero/hero.component';
import { FooterComponent } from "../footer/footer.component";
import { InfoComponent } from '../info/info.component';

@Component({
  selector: 'app-colleges',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent],
  templateUrl: './colleges.component.html',
  styleUrl: './colleges.component.scss'
})
export class CollegesComponent {

}
