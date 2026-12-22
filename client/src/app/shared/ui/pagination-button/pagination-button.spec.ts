import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginationButton } from './pagination-button';

describe('PaginationButton', () => {
  let component: PaginationButton;
  let fixture: ComponentFixture<PaginationButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginationButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
