import { inject, Injectable } from '@angular/core';
import { addDoc, collection, Firestore } from '@angular/fire/firestore';
import { Enquiry } from '../models/enquiry';

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {
  private firestore = inject(Firestore);
  private enquiryCollection = collection(this.firestore, 'enquiries');
  constructor() { }


  createEnquiry(enquiry: Enquiry) {
    return addDoc(this.enquiryCollection, enquiry);
  }
}
