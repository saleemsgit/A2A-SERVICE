import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Menu } from '../../models/menu';
import { of, Subscription } from 'rxjs';
import { AsyncPipe, CurrencyPipe, NgStyle } from '@angular/common';
import { PaymentComponent } from '../payment/payment.component';
import { RouterLink } from '@angular/router';
import { CartService } from '../../service/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, NgStyle,PaymentComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit, OnDestroy {
  private cartClearedSubscription: Subscription;
  protected cartService = inject(CartService);
  menuItems:Menu[]=[];

  constructor(){
    // const item:Menu={
    //   id: '8',
    //   name: 'Margherita Pizza',
    //   description: 'Traditional pizza with fresh tomatoes, mozzarella, and basil.',
    //   image: 'https://example.com/images/margherita-pizza.jpg',
    //   price: 10.99,
    //   discount: 5, // 5% discount
    // }
    //  this.cartService.addToCart(item);
    this.cartClearedSubscription = this.cartService.onCartCleared().subscribe(() => {
      this.loadCart(); 
    });
  }
  ngOnDestroy(): void {
    this.cartClearedSubscription.unsubscribe(); 
  }

  ngOnInit(): void {
    this.loadCart();
    
  }

  loadCart(){
    this.menuItems = this.cartService.getCart();
    console.log('load cart....')
  }

  removeItem(id:string) {
    this.cartService.removeFromCart(id);
    this.loadCart();
  }
  
  // menuObservables: Menu[] = [
  //   {
  //     id: '1',
  //     name: 'Spaghetti Carbonara',
  //     description: 'Classic Italian pasta with creamy sauce and pancetta.',
  //     image: 'https://example.com/images/spaghetti-carbonara.jpg',
  //     price: 12.99,
  //     discount: 10, // 10% discount
  //   },
  //   {
  //     id: '2',
  //     name: 'Margherita Pizza',
  //     description: 'Traditional pizza with fresh tomatoes, mozzarella, and basil.',
  //     image: 'https://example.com/images/margherita-pizza.jpg',
  //     price: 10.99,
  //     discount: 5, // 5% discount
  //   },
  //   {
  //     id: '3',
  //     name: 'Caesar Salad',
  //     description: 'Crispy romaine lettuce with Caesar dressing and croutons.',
  //     image: 'https://example.com/images/caesar-salad.jpg',
  //     price: 8.99,
  //     discount: 0, // No discount
  //   },
  // ];
}
