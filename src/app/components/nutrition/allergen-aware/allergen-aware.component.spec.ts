import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllergenAwareComponent } from './allergen-aware.component';

describe('AllergenAwareComponent', () => {
  let component: AllergenAwareComponent;
  let fixture: ComponentFixture<AllergenAwareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllergenAwareComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllergenAwareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
