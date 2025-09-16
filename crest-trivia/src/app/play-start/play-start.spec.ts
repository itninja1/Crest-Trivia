import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayStart } from './play-start';

describe('PlayStart', () => {
  let component: PlayStart;
  let fixture: ComponentFixture<PlayStart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayStart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayStart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
