import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lazyc2Component } from './lazyc2.component';

describe('Lazyc2Component', () => {
  let component: Lazyc2Component;
  let fixture: ComponentFixture<Lazyc2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Lazyc2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lazyc2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
