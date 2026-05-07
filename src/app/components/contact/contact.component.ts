import { Component, inject } from '@angular/core';
import { EnquiryService } from '../../service/enquiry.service';
import { Enquiry } from '../../models/enquiry';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DateTime } from '../../utils/date-time';
import { EnquiryComponent } from '../enquiry/enquiry.component';
import { HeroComponent } from '../hero/hero.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, EnquiryComponent, HeroComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  
}
