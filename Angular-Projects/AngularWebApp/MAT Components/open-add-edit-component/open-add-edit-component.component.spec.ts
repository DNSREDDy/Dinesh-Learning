import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenAddEditComponentComponent } from './open-add-edit-component.component';

describe('OpenAddEditComponentComponent', () => {
  let component: OpenAddEditComponentComponent;
  let fixture: ComponentFixture<OpenAddEditComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OpenAddEditComponentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenAddEditComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
