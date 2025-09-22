import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Federation } from './federation';

describe('Federation', () => {
  let component: Federation;
  let fixture: ComponentFixture<Federation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Federation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Federation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
