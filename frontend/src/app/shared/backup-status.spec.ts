import { TestBed } from '@angular/core/testing';

import { BackupStatus } from './backup-status';

describe('BackupStatus', () => {
  let service: BackupStatus;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BackupStatus);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
