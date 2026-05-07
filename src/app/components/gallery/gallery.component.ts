import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InfoComponent } from '../info/info.component';
import { HeroComponent } from '../hero/hero.component';
import { Image } from '../../models/image';
import { ImageService } from '../../service/image.service';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, HeroComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  protected images$ = inject(ImageService).images$;
  public groupedImages$: Observable<{ [category: string]: Image[] }>;

  constructor() {
    this.groupedImages$ = this.images$.pipe(
      map((images) =>
        images.reduce((groups, image) => {
          const category = image.name || 'Uncategorized';
          if (!groups[category]) {
            groups[category] = [];
          }
          groups[category].push(image);
          return groups;
        }, {} as { [category: string]: Image[] })
      )
    );
  }
  // images: Image[] = [
  //   { url: './gallery/Gallery1.jpg', name: 'Gallery 1' },
  //   { url: './gallery/Gallery2.jpg', name: 'Gallery 2' },
  //   { url: './gallery/Gallery3.jpg', name: 'Gallery 3' },
  //   { url: './gallery/Gallery4.jpg', name: 'Gallery 4' },
  //   { url: './gallery/Gallery5.jpg', name: 'Gallery 5' },
  //   { url: './gallery/Gallery6.jpg', name: 'Gallery 6' },
  //   { url: './gallery/Gallery6.jpg', name: 'Gallery 6' },
  //   { url: './gallery/Gallery6.jpg', name: 'Gallery 6' },
    
  // ];
    // currentPage = 0;
    // pageSize = 12;
    // totalImages: Image[] = [];
    // visibleImages: Image[] = [];
  
    // ngOnInit() {
    //   this.loadImages();
    // }
  
    // loadImages() {
    //   this.images$.subscribe((images) => {
    //     this.totalImages = images;
    //   });
    // }
  
    // loadNextImages() {
    //   const nextImages = this.totalImages.slice(
    //     this.currentPage * this.pageSize,
    //     (this.currentPage + 1) * this.pageSize
    //   );
    //   if (nextImages.length) {
    //     this.visibleImages = [...this.visibleImages, ...nextImages];
    //     this.currentPage++;
    //   }
    // }
  
    // loadPreviousImages() {
    //   if (this.currentPage > 0) {
    //     this.visibleImages = this.visibleImages.slice(0, -this.pageSize);
    //     this.currentPage--;
    //   }
    // }
}
