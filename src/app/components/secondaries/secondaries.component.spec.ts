import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondariesComponent } from './secondaries.component';

describe('SecondariesComponent', () => {
  let component: SecondariesComponent;
  let fixture: ComponentFixture<SecondariesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondariesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondariesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
