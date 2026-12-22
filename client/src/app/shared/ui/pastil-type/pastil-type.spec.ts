import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastilType } from './pastil-type';

describe('PastilType', () => {
  let component: PastilType;
  let fixture: ComponentFixture<PastilType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PastilType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PastilType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
