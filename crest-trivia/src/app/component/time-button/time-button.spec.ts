import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeButton } from './time-button';

describe('TimeButton', () => {
  let component: TimeButton;
  let fixture: ComponentFixture<TimeButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimeButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
