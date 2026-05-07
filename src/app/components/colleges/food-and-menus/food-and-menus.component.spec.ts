import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoodAndMenusComponent } from './food-and-menus.component';

describe('FoodAndMenusComponent', () => {
  let component: FoodAndMenusComponent;
  let fixture: ComponentFixture<FoodAndMenusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoodAndMenusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoodAndMenusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
