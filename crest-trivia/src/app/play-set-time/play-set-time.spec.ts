import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaySetTime } from './play-set-time';

describe('PlaySetTime', () => {
  let component: PlaySetTime;
  let fixture: ComponentFixture<PlaySetTime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaySetTime]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaySetTime);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
