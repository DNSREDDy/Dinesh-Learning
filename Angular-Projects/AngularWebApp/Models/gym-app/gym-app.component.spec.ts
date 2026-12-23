import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GymAppComponent } from './gym-app.component';

describe('GymAppComponent', () => {
  let component: GymAppComponent;
  let fixture: ComponentFixture<GymAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GymAppComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GymAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
