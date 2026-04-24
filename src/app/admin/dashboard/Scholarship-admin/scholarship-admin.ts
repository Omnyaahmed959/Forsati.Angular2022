// scholarship-admin.component.ts
import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
  MatDialogContent,
} from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';



interface scholarship {
  id: number;
  title: string;
  description: string;
  eligibility: string;
  location: 'Inside Egypt' | 'Outside Egypt';
  source: string;
  deadline: Date;
  userId: number;
  provider: string;
  amount: number;
}

@Component({
  selector: 'scholarship-admin',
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
    MatDialogModule,
  ],
  templateUrl: './scholarship-admin.html',
  styleUrls: ['./scholarship-admin.css'],
})
export class ScholarshipAdminComponent implements OnInit {
  displayedColumns: string[] = [
    'title',
    'provider',
    'location',
    'amount',
    'deadline',
    'source',
    'eligibility',
    'description',
    'actions',
  ];

  scholarships: scholarship[] = [
    {
      id: 1,
      title: 'Master in AI',
      description: 'Full-funded master program in artificial intelligence',
      eligibility: 'Bachelor in CS, GPA ≥ 3.0',
      location: 'Outside Egypt',
      source: 'University of Toronto',
      deadline: new Date('2025-12-31'),
      userId: 101,
      provider: 'University of Toronto',
      amount: 50000,
    },
  ];

  constructor(private dialog: MatDialog) {}

  ngOnInit(): void {}

  openAddScholarshipDialog(): void {
    const dialogRef = this.dialog.open(ScholarshipFormDialog, {
      width: '700px',
      data: { scholarship: null, isEdit: false },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.scholarship) {
        const newSch = {
          ...result.scholarship,
          id: this.scholarships.length + 1,
        };
        this.scholarships = [...this.scholarships, newSch];
      }
    });
  }

  openEditScholarshipDialog(sch: scholarship, index: number): void {
    const dialogRef = this.dialog.open(ScholarshipFormDialog, {
      width: '700px',
      data: { scholarship: { ...sch }, isEdit: true, index },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.scholarship) {
        this.scholarships[result.index] = result.scholarship;
        this.scholarships = [...this.scholarships];
      }
    });
  }

  deleteScholarship(index: number): void {
    const sch = this.scholarships[index];
    if (confirm(`هل أنت متأكد من حذف منحة "${sch.title}"؟`)) {
      this.scholarships.splice(index, 1);
      this.scholarships = [...this.scholarships];
      alert(`تم حذف "${sch.title}" بنجاح!`);
    }
  }
}

/* ---------- DIALOG ---------- */
@Component({
  selector: 'scholarship-form-dialog',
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
    MatDialogModule,
  ],
  template: `
    <h2 mat-dialog-title>{{ data.isEdit ? 'Edit Scholarship' : 'Add New Scholarship' }}</h2>

    <mat-dialog-content>
      <form #schForm="ngForm">
        <div class="form-grid">
          <!-- Title -->
          <mat-form-field appearance="outline">
            <mat-label>Title</mat-label>
            <input matInput [(ngModel)]="sch.title" name="title" required />
          </mat-form-field>

          <!-- Provider -->
          <mat-form-field appearance="outline">
            <mat-label>Provider</mat-label>
            <input matInput [(ngModel)]="sch.provider" name="provider" required />
          </mat-form-field>

          <!-- Location -->
          <mat-form-field appearance="outline">
            <mat-label>Location</mat-label>
            <mat-select [(ngModel)]="sch.location" name="location" required>
              <mat-option value="Inside Egypt">Inside Egypt</mat-option>
              <mat-option value="Outside Egypt">Outside Egypt</mat-option>
            </mat-select>
          </mat-form-field>

          <!-- Amount -->
          <mat-form-field appearance="outline">
            <mat-label>Amount (EGP)</mat-label>
            <input matInput type="number" [(ngModel)]="sch.amount" name="amount" required />
          </mat-form-field>

          <!-- Deadline -->
          <mat-form-field appearance="outline">
            <mat-label>Deadline</mat-label>
            <input matInput [matDatepicker]="picker" [(ngModel)]="sch.deadline" name="deadline" required />
            <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
            <mat-datepicker #picker></mat-datepicker>
          </mat-form-field>

          <!-- Source -->
          <mat-form-field appearance="outline">
            <mat-label>Source</mat-label>
            <input matInput [(ngModel)]="sch.source" name="source" />
          </mat-form-field>

          <!-- Eligibility -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Eligibility</mat-label>
            <textarea matInput [(ngModel)]="sch.eligibility" name="eligibility" rows="2"></textarea>
          </mat-form-field>

          <!-- Description -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Description</mat-label>
            <textarea matInput [(ngModel)]="sch.description" name="description" rows="3"></textarea>
          </mat-form-field>
        </div>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-raised-button color="primary" [disabled]="!schForm.valid" (click)="save()">
        {{ data.isEdit ? 'Update' : 'Add' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [
    `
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
    `,
  ],
})
export class ScholarshipFormDialog {
  sch: scholarship = {
    id: 0,
    title: '',
    description: '',
    eligibility: '',
    location: 'Inside Egypt',
    source: '',
    deadline: new Date(),
    userId: 101,
    provider: '',
    amount: 0,
  };

  constructor(
    public dialogRef: MatDialogRef<ScholarshipFormDialog>,
    @Inject(MAT_DIALOG_DATA)
    public data: { scholarship: scholarship | null; isEdit: boolean; index?: number }
  ) {
    if (data.scholarship) {
      this.sch = { ...data.scholarship };
    }
  }

  save() {
    this.dialogRef.close({
      scholarship: this.sch,
      index: this.data.index,
    });
  }
}