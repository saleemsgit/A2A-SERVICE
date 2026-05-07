import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalDietsComponent } from './medical-diets.component';

describe('MedicalDietsComponent', () => {
  let component: MedicalDietsComponent;
  let fixture: ComponentFixture<MedicalDietsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalDietsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalDietsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
