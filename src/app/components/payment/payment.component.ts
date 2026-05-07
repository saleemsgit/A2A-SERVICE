import { Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { PaymentService } from '../../service/payment.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { FirebaseError } from '@angular/fire/app';
import { Payment } from '../../models/payment';
import { CartService } from '../../service/cart.service';
import { CurrencyPipe } from '@angular/common';
import { style } from '@angular/animations';
import { or } from '@angular/fire/firestore';
declare var payhere: any;
@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.scss'
})
export class PaymentComponent implements OnInit{
  private paymentService = inject(PaymentService);
  // protected billingForm: FormGroup
  // private readonly merchant_id: string = '1228299'
  protected cartService = inject(CartService)
  @ViewChild('paymentRef', {static: true}) paymentRef!: ElementRef;

  constructor() {
    // this.billingForm = new FormGroup({
    //   fname: new FormControl('', Validators.required),
    //   lname: new FormControl('', Validators.required),
    //   company: new FormControl('', Validators.required),
    //   country: new FormControl('', Validators.required),
    //   street: new FormControl('', Validators.required),
    //   town: new FormControl('', Validators.required),
    //   province: new FormControl('', Validators.required),
    //   zip: new FormControl('', Validators.required),
    //   phone: new FormControl('', Validators.required),
    //   email: new FormControl('', Validators.required),
    //   info: new FormControl('', Validators.required),
    //   pay: new FormControl('payhere',Validators.required)
    // })
  }
  ngOnInit(): void {
    console.log(window.paypal)
    window.paypal.Buttons(
      {
        // style:{
        //   layout: 'horizontal',
        //   color: 'blue',
        //   shape: 'rect',
        //   label: 'paypal'
        // },
        createOrder: (data:any, actions:any)=>{
          return actions.order.create({
            purchase_units:[
              {
                amount:  {
                  value: this.cartService.getTotalNetAmount().toString(),
                  currency_code: 'GBP'
                }
              }
            ]
          })
        },
        onApprove: (data:any, actions: any)=>{
          return actions.order.capture().then((details:any)=>{
            console.log(details)
            if(details.status === "COMPLETED"){
              const transactionId=details.id;
              this.savePayment(details)
              this.cartService.clearCart();
            }
          })
        },
        onError:(error:any)=>{
          console.log(error)
        }
      }
    ).render(this.paymentRef.nativeElement)
  }

  // protected pay() {
  //   const orderId: string = this.generateOrderId();
  //   const amount: string = String(this.cartService.getTotalNetAmount());
  //   const currency: string = 'USD'
  //   // this.paymentService.generateHash(orderId, amount, currency).subscribe(
  //   //   (response: any) => {
  //   //     console.log(response);
  //   //     const hash: string = response.hash;
  //   //     this.payherePayment(hash, orderId, amount, currency);
  //   //   },
  //   //   (error) => {
  //   //     console.error('Error generating hash:', error);
  //   //   }
  //   // );
  //   this.payherePayment("hash", orderId, amount, currency);
  // }

  // private payherePayment(hash: string, orderId: string, amount: string, currency: string) {
  //   const formValues = this.billingForm.value;
  //   console.log('Hash', hash);

  //   payhere.onCompleted = function onCompleted(orderId: string) {
  //     console.log('Payment completed. OrderID:' + orderId);
  //     this.savePayment(formValues, amount, orderId);

  //   };

  //   payhere.onDismissed = function onDismissed() {
  //     console.log('Payment dismissed');
  //   };

  //   payhere.onError = function onError(error: any) {
  //     console.log('Error:' + error);
  //   };

  //   // Put the payment variables here
  //   var payment = {
  //     sandbox: true,
  //     merchant_id: this.merchant_id, // Replace your Merchant ID
  //     return_url: 'http://localhost:4200/', // Important
  //     cancel_url: 'http://localhost:4200/', // Important
  //     // notify_url: 'http://sample.com/notify',
  //     notify_url: 'http://localhost:3000/notify', // Replace with your notify URL - This should be public IP (No Localhost)
  //     order_id: orderId,
  //     items: 'menu',
  //     amount: amount,
  //     currency: currency,
  //     hash: hash, // *Replace with generated hash retrieved from backend
  //     first_name: formValues.fname,
  //     last_name: formValues.lname,
  //     email: formValues.email,
  //     phone: formValues.phone,
  //     address: formValues.street,
  //     city: formValues.town,
  //     country: formValues.country,
  //     delivery_address: formValues.street,
  //     delivery_city: formValues.town,
  //     delivery_country: formValues.country,
  //     custom_1: formValues.info,
  //     custom_2: '',
  //   };

  //   payhere.startPayment(payment);
  // }

  // private savePayment(formValues: any, amount: string, orderId: string) {
  //   const price = this.cartService.getTotalPrice()
  //   const discount = this.cartService.getTotalDiscount();
  //   const menu = this.cartService.getCart();
  //   const payment: Payment = {
  //     orderId: orderId,
  //     fname: formValues.fname,
  //     lname: formValues.lname,
  //     company: formValues.company,
  //     country: formValues.country,
  //     street: formValues.street,
  //     town: formValues.town,
  //     province: formValues.province,
  //     zip: formValues.zip,
  //     phone: formValues.phone,
  //     email: formValues.email,
  //     info: formValues.info,
  //     price: price,
  //     discount: discount,
  //     netAmount: Number(amount),
  //     menu: menu,
  //   }
  //   this.paymentService.savePayment(payment).then((res) => {
  //     console.log(res)
  //   }).catch((error: FirebaseError) => {
  //     console.log(error)
  //   })
  // }

  // generateOrderId(): string {
  //   return `ORDER-${Date.now()}`;
  // };

  private savePayment(order:any) {
    const price = this.cartService.getTotalPrice();
    const discount = this.cartService.getTotalDiscount();
    const netAmount = this.cartService.getTotalNetAmount();
    const menu = this.cartService.getCart();
    const payment: Payment = {
      price: price,
      discount: discount,
      netAmount: netAmount,
      menu: menu,
      order:order
    }
    this.paymentService.savePayment(payment).then((res) => {
      console.log(res)
    }).catch((error: FirebaseError) => {
      console.log(error)
    })
  }
}
