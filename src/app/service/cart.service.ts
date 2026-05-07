import { Injectable } from '@angular/core';
import { Menu } from '../models/menu';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartKey: string = 'cart';
  private cartClearedSubject = new Subject<void>();

  constructor() { }

  getCart(): Menu[] {
    const cart = localStorage.getItem(this.cartKey);
    return cart ? JSON.parse(cart) : [];
  }

  private saveCart(cart: Menu[]): void {
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  // addToCart(item: Menu): void {
  //   const cart = this.getCart();
  //   cart.push(item);
  //   this.saveCart(cart)
  // }

  addToCart(item: Menu): void {
    const cart = this.getCart();
    const itemExists = cart.some(menu => menu.id === item.id);
  
    if (!itemExists) {
      cart.push(item);
      this.saveCart(cart);
    } else {
      console.log('Item already exists in the cart');
    }
  }
  

  removeFromCart(id: string): void {
    const cart = this.getCart().filter(menu => menu.id !== id)
    this.saveCart(cart)
  }

  clearCart(): void {
    localStorage.removeItem(this.cartKey);
    this.cartClearedSubject.next(); 
  }

  getTotalPrice(): number {
    // return this.getCart().reduce((total, menu) => total + menu.price, 0)
    return 0;
  }

  getTotalDiscount(): number {
    // return this.getCart().reduce((total, menu) => total + (menu.price * menu.discount) / 100, 0)
    return 0;
  }

  getTotalNetAmount(): number {
    return this.getCart().reduce((total, item) => {
      // const discountedPrice = item.price - (item.price * item.discount) / 100;
      const discountedPrice = 0;
      return total + discountedPrice
    }, 0)
  }

  onCartCleared(): Observable<void> {
    return this.cartClearedSubject.asObservable(); // Expose as Observable.
  }
}
