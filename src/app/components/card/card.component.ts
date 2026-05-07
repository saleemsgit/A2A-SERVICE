import { NgClass, NgStyle } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [NgClass, NgStyle, RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  @Input() heading: string = '';
  @Input() content: string = '';
  @Input() content1: string = '';
  @Input() content2: string = '';
  @Input() content3: string = '';
  @Input() imageUrl: string = '';
  @Input() imagePosition: 'left' | 'right' = 'left';
  @Input() isButtonVisible: string = 'false';
  @Input() buttonText: string = '';
  @Input() buttonLink: string = '';
  @Input() color:string='bg-gray-200'
  @Input() isDownloadButtonVisiblePrimaries:string = 'false'
  @Input() isDownloadButtonVisibleSecondaries:string = 'false'

  // openDialog(){
  //   window.open('./secondaries/secondaries.pdf')
  // }

  // openDialog() {
  //   const url = './secondaries/secondaries.pdf';
  //   const popupWidth = 800;
  //   const popupHeight = 600;
  //   const left = (screen.width - popupWidth) / 2;
  //   const top = (screen.height - popupHeight) / 2;
  
  //   window.open(url, '_blank', `width=${popupWidth}, height=${popupHeight}, top=${top}, left=${left}, resizable=yes, scrollbars=yes`);
  // }

  // openDialog() {
  //   const url = './pdf-viewer.html'; // Open the custom page instead of the direct PDF
  //   const popupWidth = 800;
  //   const popupHeight = 600;
  //   const left = (screen.width - popupWidth) / 2;
  //   const top = (screen.height - popupHeight) / 2;
  
  //   window.open(url, '_blank', `width=${popupWidth}, height=${popupHeight}, top=${top}, left=${left}, resizable=yes, scrollbars=yes`);
  // }

  openDialog() {
    const url = './pdf-viewer.html';
  
    // Adjust window size based on device
    const isMobile = window.innerWidth < 768;
    const popupWidth = isMobile ? window.innerWidth * 0.9 : screen.width * 0.8;
    const popupHeight = isMobile ? window.innerHeight * 0.9 : screen.height * 0.8;
    const left = (screen.width - popupWidth) / 2;
    const top = (screen.height - popupHeight) / 2;
  
    window.open(
      url, 
      '_blank', 
      `width=${popupWidth}, height=${popupHeight}, top=${top}, left=${left}, resizable=yes, scrollbars=yes`
    );
  }

  openDialogPrimaries() {
    const url = './pdf-viewer-primaries.html';
  
    // Adjust window size based on device
    const isMobile = window.innerWidth < 768;
    const popupWidth = isMobile ? window.innerWidth * 0.9 : screen.width * 0.8;
    const popupHeight = isMobile ? window.innerHeight * 0.9 : screen.height * 0.8;
    const left = (screen.width - popupWidth) / 2;
    const top = (screen.height - popupHeight) / 2;
  
    window.open(
      url, 
      '_blank', 
      `width=${popupWidth}, height=${popupHeight}, top=${top}, left=${left}, resizable=yes, scrollbars=yes`
    );
  }
  
  
  
}
