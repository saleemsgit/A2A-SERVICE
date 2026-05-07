import { CurrencyPipe, NgClass, NgStyle } from '@angular/common';
import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Pay } from '../../models/pay';
import { PaymentService } from '../../service/payment.service';
import { FirebaseError } from '@angular/fire/app';
import { DateTime } from '../../utils/date-time';

@Component({
  selector: 'app-pay',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe, NgStyle, NgClass],
  templateUrl: './pay.component.html',
  styleUrl: './pay.component.scss'
})
export class PayComponent implements OnInit{
    @ViewChild('paymentRef', {static: true}) paymentRef!: ElementRef;
    protected amountForm:FormGroup
    private paymentService = inject(PaymentService)
    private dateTime = new DateTime();
    
    constructor(){
      this.amountForm = new FormGroup({
        amount: new FormControl('', Validators.required),
        description: new FormControl('', ),
        organization: new FormControl('', ),
        personName: new FormControl('',),
        schoolYear: new FormControl('')
      })
    }

    ngOnInit(): void {
      window.paypal.Buttons(
        {
          style:{
            layout: 'horizontal',
            label:'pay'
          },
          createOrder: (data:any, actions:any)=>{
            if (this.amountForm.invalid) {
              alert('Please fill out all required fields correctly.');
              return;
            }
            return actions.order.create({
              purchase_units:[
                {
                  amount:  {
                    value: this.amountForm.get('amount')?.value as number,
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
              }
            })
          },
          onError:(error:any)=>{
            console.log(error)
          }
        }
      ).render(this.paymentRef.nativeElement)
    }

    private savePayment(order:any) {
        const price = this.amountForm.get('amount')?.value;
        const description = this.amountForm.get('description')?.value || " "
        const personName = this.amountForm.get('personName')?.value || " "
        const organization = this.amountForm.get('organization')?.value || " "
        const schoolYear = this.amountForm.get('schoolYear')?.value || " "
        this.amountForm.reset();
        const payment: Pay = {
          price: price,
          description: description,
          order:order,
          personName:personName,
          organization:organization,
          schoolYear:schoolYear,
          createdAt:this.dateTime.getCurrentDateTime()
        }
        console.log(payment)
        this.paymentService.savePay(payment).then((res) => {
          console.log(res)
        }).catch((error: FirebaseError) => {
          console.log(error)
        })
      }
}
