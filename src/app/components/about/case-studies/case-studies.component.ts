import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { PopupcardComponent } from '../../popupcard/popupcard.component';
import { FooterComponent } from "../../footer/footer.component";
import { InfoComponent } from '../../info/info.component';

@Component({
  selector: 'app-case-studies',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent,PopupcardComponent],
  templateUrl: './case-studies.component.html',
  styleUrl: './case-studies.component.scss'
})
export class CaseStudiesComponent {

}
