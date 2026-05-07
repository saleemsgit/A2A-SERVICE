import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { PopupcardComponent } from '../../popupcard/popupcard.component';
import { FooterComponent } from "../../footer/footer.component";
import { InfoComponent } from '../../info/info.component';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent,PopupcardComponent],
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss'
})
export class NewsComponent {

}
