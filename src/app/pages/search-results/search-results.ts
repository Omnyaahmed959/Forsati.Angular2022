import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './search-results.html',
  styleUrls: ['./search-results.css']
})
export class SearchResultsComponent implements OnInit {
  query = '';

  // هذه مصفوفات مؤقتة للـ Jobs و Scholarships لتوضيح الفلترة
  jobs = [
    { id: 1, title: 'Frontend Developer' },
    { id: 2, title: 'Backend Developer' },
    { id: 3, title: 'Data Analyst' },
  ];

  scholarships = [
    { id: 1, title: 'Scholarship A' },
    { id: 2, title: 'Scholarship B' },
    { id: 3, title: 'Scholarship C' },
  ];

  filteredJobs: any[] = [];
  filteredScholarships: any[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.query = params['q'] || '';
      this.filterResults();
    });
  }

  filterResults() {
    const q = this.query.toLowerCase();

    this.filteredJobs = this.jobs.filter(job => job.title.toLowerCase().includes(q));
    this.filteredScholarships = this.scholarships.filter(sch => sch.title.toLowerCase().includes(q));
  }
}
