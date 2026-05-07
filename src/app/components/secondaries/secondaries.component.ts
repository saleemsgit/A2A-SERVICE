import { Component } from '@angular/core';

import { CardComponent } from '../card/card.component';
import { HeroComponent } from '../hero/hero.component';
import { InfoComponent } from '../info/info.component';
import { EnquiryComponent } from '../enquiry/enquiry.component';

@Component({
  selector: 'app-secondaries',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent, EnquiryComponent],
  templateUrl: './secondaries.component.html',
  styleUrl: './secondaries.component.scss',
})
export class SecondariesComponent {}
