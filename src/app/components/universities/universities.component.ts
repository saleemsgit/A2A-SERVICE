import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { CardComponent } from '../card/card.component';
import { InfoComponent } from '../info/info.component';
import { EnquiryComponent } from '../enquiry/enquiry.component';

@Component({
  selector: 'app-universities',
  standalone: true,
  imports: [HeroComponent, CardComponent, InfoComponent, EnquiryComponent],
  templateUrl: './universities.component.html',
  styleUrl: './universities.component.scss'
})
export class UniversitiesComponent {

}
