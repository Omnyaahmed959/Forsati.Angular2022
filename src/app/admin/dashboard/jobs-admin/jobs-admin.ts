import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef, MatDialogContent } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

interface Job {
  id: number;
  title: string;
  company: string;
  location: 'Inside Egypt' | 'Outside Egypt';
  salary: number;
  deadline: Date;
  provider: string;
  description: string;
  requirements: string;
  eligibility: string;
  jobType: string;
  source: string;
  amount: number;
  postedDate: Date;
  userId: number;
}

@Component({
  selector: 'app-jobs-admin',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule
  ],
  templateUrl: './jobs-admin.html',
  styleUrls: ['./jobs-admin.css']
})
export class JobsAdminComponent implements OnInit {
  displayedColumns: string[] = [
    'title',
    'company',
    'location',
    'salary',
    'deadline',
    'provider',
    'description',
    'requirements',
    'eligibility',
    'jobType',
    'source',
    'amount',
    'actions'
  ];

  jobs: Job[] = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechFlow',
      location: 'Inside Egypt',
      salary: 25000,
      deadline: new Date('2025-12-15'),
      provider: 'Forsati',
      description: 'Build modern UIs with Angular',
      requirements: 'Angular 15+, RxJS, TypeScript',
      eligibility: 'Bachelor in CS or equivalent',
      jobType: 'Full-time',
      source: 'LinkedIn',
      amount: 25000,
      postedDate: new Date(),
      userId: 101
    }
  ];

  constructor(private dialog: MatDialog) {}

  ngOnInit(): void {}

  openAddJobDialog(): void {
    const dialogRef = this.dialog.open(JobFormDialog, {
      width: '700px',
      data: { job: null, isEdit: false }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        result.id = this.jobs.length + 1;
        this.jobs = [...this.jobs, result];
      }
    });
  }

  openEditJobDialog(job: Job, index: number): void {
    const dialogRef = this.dialog.open(JobFormDialog, {
      width: '700px',
      data: { job: { ...job }, isEdit: true, index }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.jobs[result.index] = result.job;
        this.jobs = [...this.jobs];
      }
    });
  }

  deleteJob(index: number): void {
    if (confirm('Are you sure you want to delete this job?')) {
      this.jobs.splice(index, 1);
      this.jobs = [...this.jobs];
    }
  }
}

// ==================== DIALOG COMPONENT ====================
@Component({
  selector: 'job-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogContent,
    MatDialogModule
],
  template: `
    <h2 mat-dialog-title>{{ data.isEdit ? 'Edit Job' : 'Add New Job' }}</h2>

    <mat-dialog-content>
      <form #jobForm="ngForm">
        <div class="form-grid">
          <!-- Title -->
          <mat-form-field appearance="outline">
            <mat-label>Title</mat-label>
            <input matInput [(ngModel)]="job.title" name="title" required />
          </mat-form-field>

          <!-- Company -->
          <mat-form-field appearance="outline">
            <mat-label>Company</mat-label>
            <input matInput [(ngModel)]="job.company" name="company" required />
          </mat-form-field>

          <!-- Location -->
          <mat-form-field appearance="outline">
            <mat-label>Location</mat-label>
            <mat-select [(ngModel)]="job.location" name="location" required>
              <mat-option value="Inside Egypt">Inside Egypt</mat-option>
              <mat-option value="Outside Egypt">Outside Egypt</mat-option>
            </mat-select>
          </mat-form-field>

          <!-- Salary -->
          <mat-form-field appearance="outline">
            <mat-label>Salary (EGP)</mat-label>
            <input matInput type="number" [(ngModel)]="job.salary" name="salary" required />
          </mat-form-field>

          <!-- Deadline -->
          <mat-form-field appearance="outline">
            <mat-label>Deadline</mat-label>
            <input matInput [matDatepicker]="picker" [(ngModel)]="job.deadline" name="deadline" required />
            <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
          </mat-form-field>

          <!-- Provider -->
          <mat-form-field appearance="outline">
            <mat-label>Provider</mat-label>
            <input matInput [(ngModel)]="job.provider" name="provider" />
          </mat-form-field>

          <!-- Description -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Description</mat-label>
            <textarea matInput [(ngModel)]="job.description" name="description" rows="3"></textarea>
          </mat-form-field>

          <!-- Requirements -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Requirements</mat-label>
            <textarea matInput [(ngModel)]="job.requirements" name="requirements" rows="3"></textarea>
          </mat-form-field>

          <!-- Eligibility -->
          <mat-form-field appearance="outline">
            <mat-label>Eligibility</mat-label>
            <input matInput [(ngModel)]="job.eligibility" name="eligibility" />
          </mat-form-field>

          <!-- Job Type -->
          <mat-form-field appearance="outline">
            <mat-label>Job Type</mat-label>
            <input matInput [(ngModel)]="job.jobType" name="jobType" />
          </mat-form-field>

          <!-- Source -->
          <mat-form-field appearance="outline">
            <mat-label>Source</mat-label>
            <input matInput [(ngModel)]="job.source" name="source" />
          </mat-form-field>

          <!-- Amount -->
          <mat-form-field appearance="outline">
            <mat-label>Amount</mat-label>
            <input matInput type="number" [(ngModel)]="job.amount" name="amount" />
          </mat-form-field>
        </div>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-raised-button color="primary" [disabled]="!jobForm.valid" (click)="save()">
        {{ data.isEdit ? 'Update' : 'Add' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }
    .full-width { grid-column: span 2; }
    @media (max-width: 768px) {
      .form-grid { grid-template-columns: 1fr; }
      .full-width { grid-column: span 1; }
    }
    mat-dialog-content {
      max-height: 70vh;
      overflow-y: auto;
    }
  `]
})
export class JobFormDialog {
  job: Job = {
    id: 0,
    title: '',
    company: '',
    location: 'Inside Egypt',
    salary: 0,
    deadline: new Date(),
    provider: '',
    description: '',
    requirements: '',
    eligibility: '',
    jobType: '',
    source: '',
    amount: 0,
    postedDate: new Date(),
    userId: 101
  };

  constructor(
    public dialogRef: MatDialogRef<JobFormDialog>,
    @Inject(MAT_DIALOG_DATA) public data: { job: Job | null, isEdit: boolean, index?: number }
  ) {
    if (data.job) {
      this.job = { ...data.job };
    }
  }

  save() {
    this.dialogRef.close({
      job: this.job,
      index: this.data.index
    });
  }
}