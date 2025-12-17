import { TestBed } from '@angular/core/testing';

import { CovidCompareService } from './covid-compare-service';

describe('CovidCompareService', () => {
  let service: CovidCompareService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CovidCompareService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
