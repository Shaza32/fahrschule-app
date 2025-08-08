import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Themen } from './themen';

describe('Themen', () => {
  let component: Themen;
  let fixture: ComponentFixture<Themen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Themen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Themen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
