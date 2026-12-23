import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsyncHomeComponent } from './async-home.component';

describe('AsyncHomeComponent', () => {
  let component: AsyncHomeComponent;
  let fixture: ComponentFixture<AsyncHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AsyncHomeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsyncHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
