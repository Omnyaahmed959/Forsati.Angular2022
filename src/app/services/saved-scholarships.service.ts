// src/app/services/saved-scholarships.service.ts

import { Injectable, signal } from '@angular/core';

export interface Scholarship {
  id: number;
  title: string;
  // هنا عدّلنا الـ type عشان يقبل كل القيم اللي بتستخدميها فعلاً
  type: 'Full' | 'Merit' | 'Partial' | 'Fully Funded' | 'Partially Funded' | 'Self-Funded';
  university: string;
  country: string;
  field?: string;           // اختياري لو مش موجود في كل المنح
  description: string;
  deadline: string;
  postedDate: string;
  image: string;
  applyLink?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SavedScholarshipsService {

  private savedIds = signal<number[]>(
    JSON.parse(localStorage.getItem('savedScholarships') || '[]')
  );

  savedScholarshipsChanged = this.savedIds.asReadonly();

  private allScholarships: Scholarship[] = [
    { id: 1, title: 'Global Excellence Scholarship', type: 'Full', university: 'University of Toronto', country: 'Canada', description: 'Fully funded for top international students in STEM.', postedDate: '2025-11-01', deadline: '2025-12-15', image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400' },
    { id: 2, title: 'Merit-Based Award', type: 'Merit', university: 'Oxford University', country: 'UK', description: 'Up to £10,000 for academic excellence.', postedDate: '2025-11-03', deadline: '2025-12-20', image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400' },
    { id: 3, title: 'STEM Women Scholarship', type: 'Partial', university: 'MIT', country: 'USA', description: '$25,000 for female students in engineering.', postedDate: '2025-10-28', deadline: '2025-12-10', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400' },
    { id: 4, title: 'International Student Grant', type: 'Partial', university: 'University of Melbourne', country: 'Australia', description: 'AUD 15,000/year for undergraduates.', postedDate: '2025-11-05', deadline: '2025-12-05', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400' },
    { id: 5, title: 'Presidential Scholarship', type: 'Full', university: 'Stanford University', country: 'USA', description: 'Full tuition + living stipend for leaders.', postedDate: '2025-10-30', deadline: '2025-12-18', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400' },
    { id: 6, title: 'Engineering Excellence Award', type: 'Merit', university: 'ETH Zurich', country: 'Switzerland', description: 'CHF 12,000 for top engineering talent.', postedDate: '2025-11-02', deadline: '2025-12-12', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400' },
    { id: 7, title: 'Creative Arts Scholarship', type: 'Partial', university: 'Rhodes College', country: 'USA', description: '$18,000 for art, music, or writing.', postedDate: '2025-11-04', deadline: '2025-12-08', image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400' },
    { id: 8, title: 'Future Leaders Program', type: 'Full', university: 'NUS Singapore', country: 'Singapore', description: 'Full funding + internship for ASEAN students.', postedDate: '2025-10-29', deadline: '2025-12-22', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400' },
    { id: 9, title: 'Medical Scholarship', type: 'Full', university: 'Johns Hopkins', country: 'USA', description: 'Full MD program funding for global health leaders.', postedDate: '2025-11-06', deadline: '2025-12-25', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400' },
    { id: 10, title: 'Sustainability Grant', type: 'Partial', university: 'University of Copenhagen', country: 'Denmark', description: '€8,000 for climate & sustainability studies.', postedDate: '2025-11-01', deadline: '2025-12-15', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400' },
    { id: 11, title: 'Tech Innovation Award', type: 'Merit', university: 'Caltech', country: 'USA', description: '$30,000 for AI & robotics innovators.', postedDate: '2025-10-27', deadline: '2025-12-05', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400' },
    { id: 12, title: 'Global Health Fellowship', type: 'Full', university: 'Imperial College London', country: 'UK', description: 'Full MSc + research funding.', postedDate: '2025-11-07', deadline: '2025-12-10', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400' },
    { id: 13, title: 'Business Leadership Scholarship', type: 'Partial', university: 'INSEAD', country: 'France', description: '€20,000 for MBA candidates.', postedDate: '2025-10-31', deadline: '2025-12-15', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400' },
    { id: 14, title: 'Law Excellence Award', type: 'Merit', university: 'Harvard Law School', country: 'USA', description: '$40,000 for top law students.', postedDate: '2025-11-08', deadline: '2025-12-12', image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400' },
    { id: 15, title: 'Data Science Scholarship', type: 'Full', university: 'University of Edinburgh', country: 'UK', description: 'Full MSc in Data Science + stipend.', postedDate: '2025-11-03', deadline: '2025-12-20', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400' },
    { id: 16, title: 'Arts & Culture Grant', type: 'Partial', university: 'Sorbonne University', country: 'France', description: '€7,000 for humanities & arts.', postedDate: '2025-11-09', deadline: '2025-12-15', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400' },
    { id: 17, title: 'Entrepreneurship Award', type: 'Merit', university: 'Babson College', country: 'USA', description: '$25,000 for startup founders.', postedDate: '2025-11-02', deadline: '2025-12-18', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400' },
    { id: 18, title: 'Environmental Science Scholarship', type: 'Full', university: 'University of British Columbia', country: 'Canada', description: 'Full funding for climate research.', postedDate: '2025-11-10', deadline: '2025-12-20', image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400' },
    { id: 19, title: 'Psychology Research Grant', type: 'Partial', university: 'University of Amsterdam', country: 'Netherlands', description: '€9,000 for PhD candidates.', postedDate: '2025-11-04', deadline: '2025-12-22', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400' },
    { id: 20, title: 'Sports Excellence Scholarship', type: 'Merit', university: 'Loughborough University', country: 'UK', description: '£5,000 + training for elite athletes.', postedDate: '2025-11-11', deadline: '2025-12-25', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400' }
  ];

  getSavedScholarships(): Scholarship[] {
    return this.allScholarships.filter(s => this.savedIds().includes(s.id));
  }

  isSaved(id: number): boolean {
    return this.savedIds().includes(id);
  }

  toggleSave(id: number): void {
    this.savedIds.update(ids => {
      if (ids.includes(id)) {
        return ids.filter(x => x !== id);
      } else {
        return [...ids, id];
      }
    });
    localStorage.setItem('savedScholarships', JSON.stringify(this.savedIds()));
  }

  clearAll(): void {
    this.savedIds.set([]);
    localStorage.removeItem('savedScholarships');
  }
}