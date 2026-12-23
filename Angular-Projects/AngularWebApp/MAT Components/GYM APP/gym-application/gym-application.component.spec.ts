import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GymApplicationComponent } from './gym-application.component';

describe('GymApplicationComponent', () => {
  let component: GymApplicationComponent;
  let fixture: ComponentFixture<GymApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GymApplicationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GymApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
