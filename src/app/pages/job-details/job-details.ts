// src/app/pages/job-details/job-details.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { SavedJobsService } from '../../services/saved-jobs.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';


interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  jobType: 'Job' | 'Internship';
  description: string;
  requirements: string;
  eligibility: string;
  salary: number;
  amount: number;
  provider: string;
  source: string;
  postedDate: string;
  deadline: string;
  image: string;
  applyLink: string;
}

@Component({
  selector: 'app-job-details',
  standalone: true,
  imports: [CommonModule, RouterModule,TranslateModule ],
  templateUrl: './job-details.html',
  styleUrls: ['./job-details.css']
})
export class JobDetailsComponent implements OnInit {
  job: Job | undefined;

  constructor(
    private route: ActivatedRoute,
    private savedJobsService: SavedJobsService
  ) {}

  // بيانات تجريبية (في الواقع هتيجي من API)
  private jobs: Job[] = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'Outside Egypt',
      jobType: 'Job',
      description: 'We are looking for a passionate Senior Frontend Developer to lead our UI team. You will build high-performance web applications using React, Angular, and modern JavaScript frameworks.',
      requirements: '• 5+ years of experience in frontend development\n• Expert in React, TypeScript, and Angular\n• Strong knowledge of RESTful APIs and state management\n• Experience with CI/CD and testing frameworks',
      eligibility: '• Bachelor\'s degree in Computer Science or related field\n• Portfolio of live projects\n• English fluency required',
      salary: 120000,
      amount: 0,
      provider: 'TechCorp HR',
      source: 'LinkedIn',
      postedDate: '2025-11-01',
      deadline: '2025-12-15',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=600&fit=crop',
      applyLink: 'https://linkedin.com/jobs/apply/12345'
    },
    {
      id: 2,
      title: 'UX Design Intern',
      company: 'DesignFlow Studio',
      location: 'Inside Egypt',
      jobType: 'Internship',
      description: 'Join our creative team to work on real client projects. You\'ll participate in user research, wireframing, and prototyping using Figma and Adobe XD.',
      requirements: '• Currently enrolled in Design or HCI program\n• Proficient in Figma and prototyping tools\n• Strong portfolio (even academic projects)\n• Available 20+ hours/week',
      eligibility: '• Egyptian resident\n• 3rd or 4th year student\n• Passion for user-centered design',
      salary: 0,
      amount: 5000,
      provider: 'DesignFlow Academy',
      source: 'Company Website',
      postedDate: '2025-11-05',
      deadline: '2025-11-30',
      image: 'https://images.unsplash.com/photo-1562577308-9e3e89f2d4e6?w=1200&h=600&fit=crop',
      applyLink: 'https://designflow.eg/apply-intern'
    }
  ];

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.job = this.jobs.find(j => j.id === +(id || 0));
  }

  formatSalary(): string {
    if (this.job?.salary && this.job.salary > 0) {
      return `$${this.job.salary.toLocaleString()}/year`;
    } else if (this.job?.amount && this.job.amount > 0) {
      return `EGP ${this.job.amount.toLocaleString()} stipend`;
    }
    return 'Competitive salary';
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  /** تحقق إذا الوظيفة محفوظة */
  isSaved(): boolean {
    return this.job ? this.savedJobsService.isSaved(this.job.id) : false;
  }

  /** حفظ / إلغاء حفظ الوظيفة */
  toggleSave(): void {
    if (this.job) {
      this.savedJobsService.toggleSave(this.job.id);
    }
  }
}
