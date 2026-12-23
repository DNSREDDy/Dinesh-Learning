import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lazyc1Component } from './lazyc1.component';

describe('Lazyc1Component', () => {
  let component: Lazyc1Component;
  let fixture: ComponentFixture<Lazyc1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Lazyc1Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lazyc1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
