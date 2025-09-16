import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayEnd } from './play-end';

describe('PlayEnd', () => {
  let component: PlayEnd;
  let fixture: ComponentFixture<PlayEnd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayEnd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayEnd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
