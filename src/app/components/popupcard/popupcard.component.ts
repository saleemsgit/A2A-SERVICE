import { NgClass, NgStyle ,CommonModule} from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-popupcard',
  standalone: true,
  imports: [NgClass, NgStyle,CommonModule],
  templateUrl: './popupcard.component.html',
  styleUrl: './popupcard.component.scss'
})
export class PopupcardComponent {
  @Input() image!: string;
  @Input() topic!: string;
  @Input() description!: string;
  @Input() fullDescription!: string;

  isModalOpen: boolean = false;

  toggleModal(): void {
    
    this.isModalOpen = !this.isModalOpen;
  }
}  
