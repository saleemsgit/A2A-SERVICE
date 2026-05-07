import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { InfoComponent } from '../../info/info.component';
import { EnquiryComponent } from '../../enquiry/enquiry.component';

@Component({
  selector: 'app-food-and-menus',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent, EnquiryComponent],
  templateUrl: './food-and-menus.component.html',
  styleUrl: './food-and-menus.component.scss',
})
export class FoodAndMenusComponent {}
