import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransformationOpComponent } from './transformation-op.component';

describe('TransformationOpComponent', () => {
  let component: TransformationOpComponent;
  let fixture: ComponentFixture<TransformationOpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TransformationOpComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransformationOpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
