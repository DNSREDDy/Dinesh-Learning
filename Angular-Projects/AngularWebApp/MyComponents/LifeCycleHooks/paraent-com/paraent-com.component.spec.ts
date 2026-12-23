import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParaentComComponent } from './paraent-com.component';

describe('ParaentComComponent', () => {
  let component: ParaentComComponent;
  let fixture: ComponentFixture<ParaentComComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParaentComComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParaentComComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
