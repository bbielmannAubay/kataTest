import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecapitulatifContratComponent } from './recapitulatif-contrat.component';

describe('RecapitulatifContratComponent', () => {
  let component: RecapitulatifContratComponent;
  let fixture: ComponentFixture<RecapitulatifContratComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RecapitulatifContratComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RecapitulatifContratComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
