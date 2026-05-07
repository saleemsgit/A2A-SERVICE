import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { FooterComponent } from "../../footer/footer.component";
import { InfoComponent } from '../../info/info.component';

@Component({
  selector: 'app-insights',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent],
  templateUrl: './insights.component.html',
  styleUrl: './insights.component.scss'
})
export class InsightsComponent {

}
