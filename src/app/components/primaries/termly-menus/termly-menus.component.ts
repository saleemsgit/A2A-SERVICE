import { Component } from '@angular/core';

import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { FooterComponent } from '../../footer/footer.component';
import { InfoComponent } from '../../info/info.component';
import { EnquiryComponent } from '../../enquiry/enquiry.component';

@Component({
  selector: 'app-termly-menus',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent, EnquiryComponent],
  templateUrl: './termly-menus.component.html',
  styleUrl: './termly-menus.component.scss',
})
export class TermlyMenusComponent {}
