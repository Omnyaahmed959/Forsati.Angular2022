// src/app/pages/scholarship-details/scholarship-details.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';


interface Scholarship {
  id: number;
  title: string;
  provider: string;
  location: 'Inside Egypt' | 'Outside Egypt';
  fundingType: 'Full Funding' | 'Partial Funding' | 'Merit-Based';
  description: string;
  eligibility: string;
  amount: number;
  source: string;
  deadline: string;
  postedDate: string;
  image: string;
  applyLink: string;
}

@Component({
  selector: 'app-scholarship-details',
  standalone: true,
  imports: [CommonModule, RouterModule,TranslateModule],
  templateUrl: './scholarship-details.html',
  styleUrls: ['./scholarship-details.css']
})
export class ScholarshipDetailsComponent implements OnInit {
  scholarship: Scholarship | undefined;

  // بيانات تجريبية (في المستقبل من API)
  private scholarships: Scholarship[] = [
    {
      id: 1,
      title: 'Chevening Scholarship - UK Government',
      provider: 'British Council & UK Universities',
      location: 'Outside Egypt',
      fundingType: 'Full Funding',
      description: 'The Chevening Scholarship is the UK government’s global scholarship programme, funded by the Foreign, Commonwealth and Development Office and partner organisations. It offers future leaders a unique opportunity to study in the UK.',
      eligibility: '• Egyptian citizen\n• Minimum 2 years of work experience\n• Bachelor\'s degree with excellent grades\n• Strong leadership potential\n• Commitment to return to Egypt',
      amount: 0, // Full = 0
      source: 'Official Website',
      postedDate: '2025-11-01',
      deadline: '2025-12-15',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&h=600&fit=crop',
      applyLink: 'https://www.chevening.org/apply'
    },
    {
      id: 2,
      title: 'DAAD Scholarship for Master’s in Germany',
      provider: 'German Academic Exchange Service',
      location: 'Outside Egypt',
      fundingType: 'Full Funding',
      description: 'Fully funded scholarship for outstanding graduates from developing countries to pursue a Master’s degree in Germany.',
      eligibility: '• Recent graduate (max 6 years)\n• Excellent academic record\n• Professional experience preferred\n• German or English proficiency',
      amount: 0,
      source: 'DAAD Portal',
      postedDate: '2025-11-05',
      deadline: '2025-12-20',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=600&fit=crop',
      applyLink: 'https://www.daad.de'
    },
    {
      id: 3,
      title: 'Egyptian Government Scholarship for Undergraduates',
      provider: 'Ministry of Higher Education',
      location: 'Inside Egypt',
      fundingType: 'Partial Funding',
      description: 'Scholarship covering 70% of tuition fees for outstanding Egyptian students at public universities.',
      eligibility: '• Egyptian nationality\n• Thanaweya Amma score above 95%\n• Financial need proof\n• Good conduct',
      amount: 25000,
      source: 'Ministry Portal',
      postedDate: '2025-10-28',
      deadline: '2025-11-30',
      image: 'https://images.unsplash.com/photo-1523050858588-9cb2b3c31eec?w=1200&h=600&fit=crop',
      applyLink: 'https://mohesr.gov.eg'
    },
    {
      id: 4,
      title: 'AUC Merit Scholarship',
      provider: 'The American University in Cairo',
      location: 'Inside Egypt',
      fundingType: 'Merit-Based',
      description: 'Merit-based scholarship for top-performing students at AUC covering up to 100% of tuition.',
      eligibility: '• Top 5% in Thanaweya Amma or equivalent\n• Leadership & extracurricular activities\n• Excellent English proficiency',
      amount: 180000,
      source: 'AUC Website',
      postedDate: '2025-11-10',
      deadline: '2026-03-01',
      image: 'https://images.unsplash.com/photo-1562778353-5e4e2e6d0b95?w=1200&h=600&fit=crop',
      applyLink: 'https://www.aucegypt.edu/admissions/scholarships'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.scholarship = this.scholarships.find(s => s.id === +(id || 0));
  }

  getFundingText(): string {
    if (this.scholarship?.fundingType === 'Full Funding') return 'Fully Funded';
    if (this.scholarship?.fundingType === 'Partial Funding') return `EGP ${this.scholarship.amount.toLocaleString()}`;
    if (this.scholarship?.fundingType === 'Merit-Based') return 'Up to EGP ' + this.scholarship?.amount.toLocaleString();
    return 'Funding Available';
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}