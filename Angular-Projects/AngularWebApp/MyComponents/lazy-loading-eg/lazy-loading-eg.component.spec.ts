import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LazyLoadingEgComponent } from './lazy-loading-eg.component';

describe('LazyLoadingEgComponent', () => {
  let component: LazyLoadingEgComponent;
  let fixture: ComponentFixture<LazyLoadingEgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LazyLoadingEgComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LazyLoadingEgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
