import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionContractComponent } from './section-contract.component';

describe('SectionContractComponent', () => {
    let component: SectionContractComponent;
    let fixture: ComponentFixture<SectionContractComponent>;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [ SectionContractComponent ]
        })
        .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(SectionContractComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should be created', () => {
        expect(component).toBeTruthy();
    });
});
