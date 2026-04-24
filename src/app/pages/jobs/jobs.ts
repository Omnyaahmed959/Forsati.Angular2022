import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';


export interface Job {
  id: number;
  title: string;
  type: string;
  company: string;
  location: string;
  description: string;
  postedDate: string;
  deadline: string;
  image: string;

  salary?: number;
  source?: string;
  requirements?: string;
  amount?: number;
}


@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule,TranslateModule ],
  templateUrl: './jobs.html',
  styleUrls: ['./jobs.css']
})
export class JobsComponent implements OnInit {

  jobs: Job[] = [];
  APIUrl = 'http://localhost:5012/api/jobs';

  currentPage = 1;
  jobsPerPage = 10;
  

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs() {
    this.http.get<Job[]>(this.APIUrl).subscribe({
      next: (data) => {
        this.jobs = data;
      },
      error: (err) => {
        console.error('Error fetching jobs:', err);
      }
    });
  }

  // Pagination
  get paginatedJobs(): Job[] {
    const start = (this.currentPage - 1) * this.jobsPerPage;
    return this.jobs.slice(start, start + this.jobsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.jobs.length / this.jobsPerPage);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
}
