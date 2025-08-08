import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lernen } from './lernen';

describe('Lernen', () => {
  let component: Lernen;
  let fixture: ComponentFixture<Lernen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lernen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lernen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
