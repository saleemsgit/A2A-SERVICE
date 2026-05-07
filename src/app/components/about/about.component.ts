import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { CardComponent } from '../card/card.component';
import { InfoComponent } from '../info/info.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [HeroComponent, CardComponent, InfoComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

}
