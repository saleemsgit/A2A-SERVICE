import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { InfoComponent } from '../../info/info.component';
import { EnquiryComponent } from '../../enquiry/enquiry.component';

@Component({
  selector: 'app-how-we-work',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent, EnquiryComponent],
  templateUrl: './how-we-work.component.html',
  styleUrl: './how-we-work.component.scss',
})
export class HowWeWorkComponent {}
