import { Component, inject, Input, OnInit } from '@angular/core';
import { ImageService } from '../../service/image.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ImageName } from '../../utils/image-name';
import { AsyncPipe, NgStyle } from '@angular/common';
import { map, Observable, of } from 'rxjs';
import { Image } from '../../models/image';
import { animate, style, transition, trigger } from '@angular/animations';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PayComponent } from "../pay/pay.component";
import { CardComponent } from '../card/card.component';
import { InfoComponent } from '../info/info.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, AsyncPipe, PayComponent, CardComponent, InfoComponent,NgStyle],
templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  animations: [
    trigger('fadeInAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-in', style({ opacity: 1 })),
      ]),
    ]),
  ],
})
export class HomeComponent {
  protected images$ = inject(ImageService).images$;

  currentPage = 0;
  pageSize = 1;
  totalImages: Image[] = [];
  visibleImages: Image[] = [];

  ngOnInit() {
    this.loadImages();
  }

  loadImages() {
    this.images$.subscribe((images) => {
      this.totalImages = images;
    });
  }

  loadNextImages() {
    const nextImages = this.totalImages.slice(
      this.currentPage * this.pageSize,
      (this.currentPage + 1) * this.pageSize
    );
    if (nextImages.length) {
      this.visibleImages = [...this.visibleImages, ...nextImages];
      this.currentPage++;
    }
  }

  loadPreviousImages() {
    if (this.currentPage > 0) {
      this.visibleImages = this.visibleImages.slice(0, -this.pageSize);
      this.currentPage--;
    }
  }
}
