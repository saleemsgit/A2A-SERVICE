import { Component, inject } from '@angular/core';
import { EnquiryService } from '../../service/enquiry.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DateTime } from '../../utils/date-time';
import { Enquiry } from '../../models/enquiry';

@Component({
  selector: 'app-enquiry',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './enquiry.component.html',
  styleUrl: './enquiry.component.scss'
})
export class EnquiryComponent {
  private enquiryService = inject(EnquiryService);
  protected enquiryForm: FormGroup;
  protected loading = false;
  private dateTime = new DateTime();

  constructor() { 
    this.enquiryForm = new FormGroup({
      fName: new FormControl('',Validators.required),
      lName: new FormControl('',Validators.required),
      email: new FormControl('',Validators.required),
      reason: new FormControl('',Validators.required),
      enquiry: new FormControl('',Validators.required),
      agree: new FormControl('',Validators.requiredTrue)
    });
  }

  createEnquiry() {
    this.loading = true;
    const enquiry:Enquiry = {
      fName: this.enquiryForm.get('fName')!.value as string,
      lName: this.enquiryForm.get('lName')!.value as string,
      email: this.enquiryForm.get('email')!.value as string,
      reason: this.enquiryForm.get('reason')!.value as string,
      enquiry: this.enquiryForm.get('enquiry')!.value as string,
      agree: this.enquiryForm.get('agree')!.value as boolean,
      createdAt: this.dateTime.getCurrentDateTime(),
    }
    this.enquiryService.createEnquiry(enquiry)
    .then((res) => {
      console.log(res);
      alert("Enquiry Submitted Successfully!"); // Success alert
      this.loading=false;
    })
    .catch((error) => {
      console.error(error);
      alert("An error occurred while submitting the enquiry."); // Error alert
      this.loading=false;
    });
  
  }
}
