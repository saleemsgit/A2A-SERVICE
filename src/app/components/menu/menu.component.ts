// import { Component, inject, OnInit } from '@angular/core';
// import { CartService } from '../../service/cart.service';
// import { Menu, MenuType } from '../../models/menu';
// import { MenuService } from '../../service/menu.service';
// import { BehaviorSubject, combineLatest, debounceTime, map, Observable, of } from 'rxjs';
// import { AsyncPipe, CurrencyPipe, NgClass } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { animate, style, transition, trigger } from '@angular/animations';
// import { PayComponent } from '../pay/pay.component';
// import { InfoComponent } from '../info/info.component';
// import { MenuItemComponent } from '../menu-item/menu-item.component';
// import { HeroComponent } from '../hero/hero.component';
// @Component({
//   selector: 'app-menu',
//   standalone: true,
//   imports: [AsyncPipe, PayComponent, FormsModule, MenuItemComponent, HeroComponent],
//   templateUrl: './menu.component.html',
//   styleUrl: './menu.component.scss',
//   animations: [
//       trigger('fadeInAnimation', [
//         transition(':enter', [
//           style({ opacity: 0 }),
//           animate('500ms ease-in', style({ opacity: 1 }))
//         ]),
//       ]),
//     ]
// })
// export class MenuComponent implements OnInit {
//   private cartService = inject(CartService);
//   private menuService = inject(MenuService);

//   protected menus$: Observable<Menu[]>=of([])
//   protected filteredMenus$ = new BehaviorSubject<Menu[]>([]);
//   protected menuType = MenuType;
//   protected searchText$ = new BehaviorSubject<string>('');
//   protected selectedFilters$ = new BehaviorSubject<Record<string, boolean>>({
//     school: false,
//     weddings: false,
//     parties: false
//   });

//   addToCart(menu: Menu) {
//     this.cartService.addToCart(menu);
//   }

//   ngOnInit(): void {
//     this.menus$ = this.menuService.getAllMenus();
//     combineLatest([
//       this.menus$,
//       this.searchText$,
//       this.selectedFilters$
//     ]).pipe(
//       debounceTime(200),
//       map(([menus, searchText, selectedFilters]) =>
//         this.applyFilter(menus, searchText, selectedFilters)
//       )
//     ).subscribe(res=>{
//       console.log(res)
//        this.filteredMenus$.next(res)
//     })
//   }

//   onSearchChange(value: string): void {
//     this.searchText$.next(value);
//     console.log(value)
//   }

//   toggleFilter(filterType: MenuType): void {
//     const currentFilters = this.selectedFilters$.value;
//     currentFilters[filterType] = !currentFilters[filterType];
//     this.selectedFilters$.next(currentFilters);
//   }

//   private applyFilter(menus: Menu[], searchText: string, selectedFilters: Record<string, boolean>): Menu[] {
//     let filtered = menus;

//     if (searchText) {
//       filtered = filtered.filter(menu =>
//         menu.name.toLowerCase().includes(searchText.toLowerCase())
//       );
//     }

//     // if (selectedFilters['school']) {
//     //   filtered = filtered.filter(menu => menu.type === MenuType.SCHOOL);
//     // }
//     // if (selectedFilters['weddings']) {
//     //   filtered = filtered.filter(menu => menu.type === MenuType.WEDDINGS);
//     // }
//     // if (selectedFilters['parties']) {
//     //   filtered = filtered.filter(menu => menu.type === MenuType.PARTIES);
//     // }
    
//     return filtered;
//   }

// }
import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../service/cart.service';
import { Menu, MenuType } from '../../models/menu';
import { MenuService } from '../../service/menu.service';
import { BehaviorSubject, combineLatest, debounceTime, map, Observable, of } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { animate, style, transition, trigger } from '@angular/animations';
import { PayComponent } from '../pay/pay.component';
import { MenuItemComponent } from '../menu-item/menu-item.component';
import { HeroComponent } from '../hero/hero.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [AsyncPipe, PayComponent, FormsModule, MenuItemComponent, HeroComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  animations: [
    trigger('fadeInAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-in', style({ opacity: 1 }))
      ]),
    ]),
  ]
})
export class MenuComponent implements OnInit {
  private cartService = inject(CartService);
  private menuService = inject(MenuService);

  protected menus$: Observable<Menu[]> = of([]);
  protected filteredMenus$ = new BehaviorSubject<Menu[]>([]);
  protected groupedMenus$ = new BehaviorSubject<Map<string, Menu[]>>(new Map());
  protected menuType = MenuType;
  protected searchText$ = new BehaviorSubject<string>('');
  protected selectedFilters$ = new BehaviorSubject<Record<MenuType, boolean>>({
    [MenuType.SCHOOL]: false,
    [MenuType.WEDDINGS]: false,
    [MenuType.PARTIES]: false
  });

  ngOnInit(): void {
    this.menus$ = this.menuService.getAllMenus();
    combineLatest([
      this.menus$,
      this.searchText$,
      this.selectedFilters$
    ]).pipe(
      debounceTime(200),
      map(([menus, searchText, selectedFilters]) =>
        this.applyFilter(menus, searchText, selectedFilters)
      ),
      map(filteredMenus => this.groupMenusByType(filteredMenus))
    ).subscribe(res => {
      this.groupedMenus$.next(res);
    });
  }

  addToCart(menu: Menu): void {
    this.cartService.addToCart(menu);
  }

  onSearchChange(value: string): void {
    this.searchText$.next(value);
  }

  toggleFilter(filterType: MenuType): void {
    const currentFilters = this.selectedFilters$.value;
    currentFilters[filterType] = !currentFilters[filterType];
    this.selectedFilters$.next(currentFilters);
  }

  private applyFilter(menus: Menu[], searchText: string, selectedFilters: Record<MenuType, boolean>): Menu[] {
    let filtered = menus;

    // Filter by search text
    if (searchText) {
      filtered = filtered.filter(menu =>
        menu.name.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Filter by selected categories
    const activeFilters = Object.keys(selectedFilters).filter(key => selectedFilters[key as MenuType]);
    if (activeFilters.length > 0) {
      filtered = filtered.filter(menu => activeFilters.includes(menu.category));
    }

    return filtered;
  }

  private groupMenusByType(menus: Menu[]): Map<string, Menu[]> {
    const grouped = new Map<string, Menu[]>();
    menus.forEach(menu => {
      if (!grouped.has(menu.category)) {
        grouped.set(menu.category, []);
      }
      grouped.get(menu.category)?.push(menu);
    });
    return grouped;
  }
}