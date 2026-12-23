import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CRUDUsingMatUIComponent } from './crudusing-mat-ui.component';

describe('CRUDUsingMatUIComponent', () => {
  let component: CRUDUsingMatUIComponent;
  let fixture: ComponentFixture<CRUDUsingMatUIComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CRUDUsingMatUIComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CRUDUsingMatUIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
