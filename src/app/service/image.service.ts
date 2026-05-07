import { inject, Injectable } from '@angular/core';
import { collection, collectionData } from '@angular/fire/firestore';
import { Image } from '../models/image';
import { Firestore } from '@angular/fire/firestore';
import { ImageName } from '../utils/image-name';
import { BehaviorSubject, catchError, find, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private firestore = inject(Firestore)
  private imageCollection = collection(this.firestore, 'image')
  public images$: Observable<Image[]> =collectionData(this.imageCollection, { idField: 'id' });
  
}
