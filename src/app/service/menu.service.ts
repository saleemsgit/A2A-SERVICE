import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { collection, collectionData, Firestore } from '@angular/fire/firestore';
import { Menu } from '../models/menu'; // Adjust the path to your Menu interface/model

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  constructor(private firestore: Firestore) {}

  /**
   * Get all data from the 'menu' collection in Firestore
   * @returns Observable<Menu[]> - An observable containing the array of menu items
   */
  getAllMenus(): Observable<Menu[]> {
    const menuCollection = collection(this.firestore, 'menu'); // Reference to 'menu' collection
    return collectionData(menuCollection, { idField: 'id' }) as Observable<Menu[]>;
  }
}
