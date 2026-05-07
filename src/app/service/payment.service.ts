import { HttpClient, HttpHandler, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Payment } from '../models/payment';
import {
  addDoc,
  collection,
  Firestore,
} from '@angular/fire/firestore';
import { Pay } from '../models/pay';
@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private http = inject(HttpClient)
  private apiUrl = "http://localhost:3000/hash"
  private firestore = inject(Firestore);
  private paymentCollection = collection(
    this.firestore,
    "payments"
  );

  constructor() { }

  generateHash(orderId: string, amount: string, currency: string): Observable<string> {
    const data = {
      orderId: orderId,
      amount: amount,
      currency: currency
    }

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<string>(this.apiUrl, data, { headers });
  }

  savePayment(payment:Payment){
    return addDoc(this.paymentCollection, payment);
  }

  savePay(payment:Pay){
    return addDoc(this.paymentCollection, payment);
  }
}
