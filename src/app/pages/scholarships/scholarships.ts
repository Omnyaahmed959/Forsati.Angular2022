// src/app/pages/scholarships/scholarships.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScholarshipService, Scholarship } from '../../services/scholarship.service';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-scholarships',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule, TranslateModule],
  templateUrl: './scholarships.html',
  styleUrls: ['./scholarships.css']
})
export class ScholarshipsComponent implements OnInit {
  scholarships: Scholarship[] = [];
  currentPage = 1;
  itemsPerPage = 10;

  constructor(private scholarshipService: ScholarshipService) {}

  ngOnInit(): void {
    this.load();
  }

  load(page: number = 1) {
    this.scholarshipService.getScholarships(undefined, undefined, page).subscribe({
      next: (data) => {
        this.scholarships = data;
        this.currentPage = page;
      },
      error: (err) => console.error('Error loading scholarships', err)
    });
  }

  get paginatedScholarships(): Scholarship[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.scholarships.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.scholarships.length / this.itemsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.load(this.currentPage + 1);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.load(this.currentPage - 1);
    }
  }
}
