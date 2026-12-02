import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BackupStatusService {

  // Initial backup statuses
  table01Status: 'Pending' | 'Complete' = 'Pending';
  table02Status: 'Pending' | 'Complete' = 'Pending';

  // Mark Database Table 01 backup as complete
  completeTable01(): void {
    this.table01Status = 'Complete';
  }

  // Mark Database Table 02 backup as complete
  completeTable02(): void {
    this.table02Status = 'Complete';
  }

  // Check whether both database backups are complete
  areAllBackupsComplete(): boolean {
    return (
      this.table01Status === 'Complete' &&
      this.table02Status === 'Complete'
    );
  }

  // Reset both backup statuses when required
  resetStatuses(): void {
    this.table01Status = 'Pending';
    this.table02Status = 'Pending';
  }
}
