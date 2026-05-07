import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermlyMenusComponent } from './termly-menus.component';

describe('TermlyMenusComponent', () => {
  let component: TermlyMenusComponent;
  let fixture: ComponentFixture<TermlyMenusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermlyMenusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TermlyMenusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
