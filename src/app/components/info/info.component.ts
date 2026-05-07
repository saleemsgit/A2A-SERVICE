import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info',
  standalone: true,
  imports: [],
  templateUrl: './info.component.html',
  styleUrl: './info.component.scss',
})
export class InfoComponent {
  @Input() title: string = '';
  @Input() description1: string = '';
  @Input() description2: string = '';
  @Input() description3: string = '';
  @Input() description4: string = '';
  @Input() isButtonVisible: string = 'false';
  @Input() buttonText: string = '';
  @Input() buttonLink: string = '';
}
