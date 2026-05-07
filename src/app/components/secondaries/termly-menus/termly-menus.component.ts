import { Component } from '@angular/core';
import { CardComponent } from '../../card/card.component';
import { HeroComponent } from '../../hero/hero.component';
import { InfoComponent } from '../../info/info.component';

@Component({
  selector: 'app-termly-menus',
  standalone: true,
  imports: [CardComponent, HeroComponent, InfoComponent],
  templateUrl: './termly-menus.component.html',
  styleUrl: './termly-menus.component.scss',
})
export class TermlyMenusComponent {}
