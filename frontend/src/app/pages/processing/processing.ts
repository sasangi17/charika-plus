import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
  Output,
  EventEmitter
} from '@angular/core';

@Component({
  selector: 'app-processing',
  standalone: true,
  imports: [],
  templateUrl: './processing.html',
  styleUrl: './processing.css'
})
export class Processing implements OnInit, OnDestroy {

  @Output() close = new EventEmitter<void>();

  employeeIds: string[] = [
    'EMP001', 'EMP002', 'EMP003', 'EMP004', 'EMP005',
    'EMP006', 'EMP007', 'EMP008', 'EMP009', 'EMP010',
    'EMP011', 'EMP012', 'EMP013', 'EMP014', 'EMP015',
    'EMP016', 'EMP017', 'EMP018', 'EMP019', 'EMP020'
  ];

  currentEmployeeIndex = 0;
  currentEmployeeId = '';
  currentEmployeeProgress = 0;

  overallProgress = 0;
  employeesProcessed = 0;
  totalEmployees = this.employeeIds.length;

  isProcessing = false;
  isCompleted = false;

  private processingInterval?: ReturnType<typeof setInterval>;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.startProcessing();
  }

  startProcessing(): void {

    if (this.isProcessing || this.isCompleted) {
      return;
    }

    this.isProcessing = true;

    this.loadNextEmployee();

    this.processingInterval = setInterval(() => {

      if (this.currentEmployeeIndex >= this.totalEmployees) {
        this.finishProcessing();
        return;
      }

      this.currentEmployeeProgress += 20;

      if (this.currentEmployeeProgress >= 100) {

        this.currentEmployeeProgress = 100;

        this.employeesProcessed++;

        this.overallProgress = Math.round(
          (this.employeesProcessed / this.totalEmployees) * 100
        );

        this.currentEmployeeIndex++;

        if (this.currentEmployeeIndex >= this.totalEmployees) {
          this.finishProcessing();
        } else {
          this.loadNextEmployee();
        }
      }

      this.cdr.detectChanges();

    }, 1000);
  }

  loadNextEmployee(): void {

    this.currentEmployeeId =
      this.employeeIds[this.currentEmployeeIndex];

    this.currentEmployeeProgress = 0;

    this.cdr.detectChanges();
  }

  finishProcessing(): void {

    if (this.processingInterval) {
      clearInterval(this.processingInterval);
      this.processingInterval = undefined;
    }

    this.overallProgress = 100;
    this.employeesProcessed = this.totalEmployees;

    this.isProcessing = false;
    this.isCompleted = true;

    this.cdr.detectChanges();
  }

  closeModal(): void {
    this.close.emit();
  }

  goToDashboard(): void {
    this.close.emit();
  }

  ngOnDestroy(): void {

    if (this.processingInterval) {
      clearInterval(this.processingInterval);
      this.processingInterval = undefined;
    }
  }
}
