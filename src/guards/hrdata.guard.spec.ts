import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { hrdataGuard } from './hrdata.guard';

describe('hrdataGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => hrdataGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
