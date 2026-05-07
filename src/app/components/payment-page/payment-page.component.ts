import { Component } from '@angular/core';
import { PayComponent } from '../pay/pay.component';
import { InfoComponent } from '../info/info.component';
import { HeroComponent } from '../hero/hero.component';

@Component({
  selector: 'app-payment-page',
  standalone: true,
  imports: [PayComponent,HeroComponent],
  templateUrl: './payment-page.component.html',
  styleUrl: './payment-page.component.scss'
})
export class PaymentPageComponent {

}
