import { TestBed } from '@angular/core/testing';
import { ReportForm } from './report-form';

describe('ReportForm', () => {
  let service: ReportForm;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReportForm);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
