import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScholarshipDetails } from './scholarship-details';

describe('ScholarshipDetails', () => {
  let component: ScholarshipDetails;
  let fixture: ComponentFixture<ScholarshipDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScholarshipDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
