import { Component } from '@angular/core';
import { EnquiryComponent } from '../enquiry/enquiry.component';
import { CardComponent } from '../card/card.component';
import { HeroComponent } from '../hero/hero.component';
import { InfoComponent } from '../info/info.component';

@Component({
  selector: 'app-independent',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent, EnquiryComponent],
  templateUrl: './independent.component.html',
  styleUrl: './independent.component.scss',
})
export class IndependentComponent {}
