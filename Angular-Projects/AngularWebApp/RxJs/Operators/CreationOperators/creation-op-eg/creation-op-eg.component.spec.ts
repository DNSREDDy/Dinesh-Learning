import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreationOpEgComponent } from './creation-op-eg.component';

describe('CreationOpEgComponent', () => {
  let component: CreationOpEgComponent;
  let fixture: ComponentFixture<CreationOpEgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreationOpEgComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreationOpEgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
