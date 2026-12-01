import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  userName = 'Imasha Perera';
  userEmail = 'imiperera@gmail.com';

  table01Status = 'Pending';
  table02Status = 'Pending';

  constructor(private router: Router) {}

  backupTable01(): void {
  this.table01Status = 'Complete';
  console.log('DB Table 01 backup completed (demo only)');
}

  backupTable02(): void {
  this.table02Status = 'Complete';
  console.log('DB Table 02 backup completed (demo only)');
}

  startProcess(): void {
  if (
    this.table01Status !== 'Complete' ||
    this.table02Status !== 'Complete'
  ) {
    return;
  }
 this.router.navigate(['/processing']);
}

  logout(): void {
    this.router.navigate(['/login']);
  }
}
