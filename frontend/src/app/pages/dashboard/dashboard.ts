import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Header } from '../../shared/header/header';
import { Processing } from '../processing/processing';
import { BackupStatusService } from '../../shared/backup-status';
import {Footer} from "../../shared/footer/footer"

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Header, Processing, Footer],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  userName = 'Imasha Perera';
  userEmail = 'imiperera@gmail.com';

  errorMessage = '';
  showProcessingModal = false;

  constructor(
    private router: Router,
    private backupStatus: BackupStatusService
  ) {}

  get table01Status(): string {
    return this.backupStatus.table01Status;
  }

  get table02Status(): string {
    return this.backupStatus.table02Status;
  }

  backupTable01(): void {
    this.backupStatus.completeTable01();
    this.errorMessage = '';
  }

  backupTable02(): void {
    this.backupStatus.completeTable02();
    this.errorMessage = '';
  }

  startProcess(): void {

    if (!this.backupStatus.areAllBackupsComplete()) {

      if (
        this.table01Status === 'Pending' &&
        this.table02Status === 'Pending'
      ) {
        this.errorMessage = 'Please complete both database backups before starting the process.';
      }
      else if (this.table01Status === 'Pending') {
        this.errorMessage = 'Please complete Database Table 01 backup before starting the process.';
      }
      else {
        this.errorMessage = 'Please complete Database Table 02 backup before starting the process.';
      }

      return;
    }

    this.errorMessage = '';
    this.showProcessingModal = true;
  }

  closeProcessingModal(): void {
    this.showProcessingModal = false;
  }

  logout(): void {
    this.router.navigate(['/login']);
  }
}
