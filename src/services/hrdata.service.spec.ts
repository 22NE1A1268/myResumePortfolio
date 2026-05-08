import { TestBed } from '@angular/core/testing';

import { HrdataService } from './hrdata.service';

describe('HrdataService', () => {
  let service: HrdataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HrdataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
