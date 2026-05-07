import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../service/cart.service';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgStyle],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss',
})
export class NavBarComponent {
  protected cartService = inject(CartService);
  protected isShow: boolean = false;
  protected visibleKey = '';
  protected navItems = [
    {
      key: 'home',
      name: 'Home',
      path: 'home',
      subItems: [],
    },
    {
      key: 'menu',
      name: 'Catering Menu',
      path: 'menu',
      subItems: [],
    },
    {
      key: 'primaries',
      name: 'Primaries',
      path: 'primaries',
      subItems: [
        {
          key: 'how-we-work',
          name: 'How We Work',
          path: 'primaries/how-we-work',
        },
        {
          key: 'food-menus',
          name: 'Food & Menus',
          path: 'primaries/food-menus',
        },
        {
          key: 'termly-menus',
          name: 'Termly Menus',
          path: 'primaries/termly-menus',
        },
      ],
    },
    {
      key: 'secondaries',
      name: 'Secondaries',
      path: 'secondaries',
      subItems: [
        {
          key: 'how-we-work',
          name: 'How We Work',
          path: 'secondaries/how-we-work',
        },
        {
          key: 'food-menus',
          name: 'Food & Menus',
          path: 'secondaries/food-menus',
        },
        {
          key: 'termly-menus',
          name: 'Termly Menus',
          path: 'secondaries/termly-menus',
        },
      ],
    },
    {
      key: 'colleges',
      name: 'Colleges',
      path: 'colleges',
      subItems: [
        {
          key: 'how-we-work',
          name: 'How We Work',
          path: 'colleges/how-we-work',
        },
        {
          key: 'food-menus',
          name: 'Food & Menus',
          path: 'colleges/food-menus',
        },
      ],
    },
    {
      key: 'universities',
      name: 'Universities',
      path: 'universities',
      subItems: [
        {
          key: 'how-we-work',
          name: 'How We Work',
          path: 'universities/how-we-work',
        },
        {
          key: 'food-menus',
          name: 'Food & Menus',
          path: 'universities/food-menus',
        },
      ],
    },
    {
      key: 'independent',
      name: 'Independent',
      path: 'independent',
      subItems: [
        {
          key: 'how-we-work',
          name: 'How We Work',
          path: 'independent/how-we-work',
        },
        {
          key: 'food-menus',
          name: 'Food & Menus',
          path: 'independent/food-menus',
        },
      ],
    },
    {
      key: 'nutrition',
      name: 'Nutrition',
      path: 'nutrition',
      subItems: [
        {
          key: 'our-approach',
          name: 'Our Approach',
          path: 'nutrition/our-approach',
        },
        {
          key: 'allergen-aware',
          name: 'Allergen Aware',
          path: 'nutrition/allergen-aware',
        },
        {
          key: 'medical-diets',
          name: 'Medical Diets',
          path: 'nutrition/medical-diets',
        },
      ],
    },
    {
      key: 'about-us',
      name: 'About Us',
      path: 'about-us',
      subItems: [
        { key: 'news', name: 'News', path: 'about-us/news' },
        { key: 'careers', name: 'Careers', path: 'about-us/careers' },
        {
          key: 'sustainability',
          name: 'Sustainability',
          path: 'about-us/sustainability',
        },
        {
          key: 'case-studies',
          name: 'Case Studies',
          path: 'about-us/case-studies',
        },
        { key: 'insights', name: 'Insights', path: 'about-us/insights' },
      ],
    },
    {
      key: 'gallery',
      name: 'Gallery',
      path: 'gallery',
      subItems: [],
    },
    {
      key: 'payment',
      name: 'Payment',
      path: 'payment',
      subItems: [],
    },
    
    {
      key: 'contact',
      name: 'Contact',
      path: 'contact-us',
      subItems: [],
    },
  ];

  toggle() {
    this.isShow = !this.isShow;
  }

  hide() {
    this.isShow = false;
  }

  toggleSubItem(key: string) {
    if (this.visibleKey === key) {
      this.visibleKey = '';
      return;
    }
    this.visibleKey = key;
  }
}
