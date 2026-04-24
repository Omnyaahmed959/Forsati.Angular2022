import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../app/services/api.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SavedJobsService {
  toggleSave(id: number) {
    throw new Error('Method not implemented.');
  }
  isSaved(id: number): boolean {
    throw new Error('Method not implemented.');
  }
  private api = inject(ApiService);

  // المصدر اللي هنشارك منه البيانات
  private savedJobsSource = new BehaviorSubject<any[]>([]);
  savedJobs$ = this.savedJobsSource.asObservable();

  // جلب الوظائف المحفوظة من الـ API
  loadSavedJobs() {
    this.api.get('jobs/saved').subscribe({
      next: (jobs: any) => {
        this.savedJobsSource.next(jobs);
      },
      error: (err) => {
        console.error('فشل جلب الوظائف المحفوظة', err);
        this.savedJobsSource.next([]);
      }
    });
  }

  // حذف وظيفة من المحفوظات
  unsaveJob(jobId: number) {
    this.api.delete(`jobs/saved/${jobId}`).subscribe({
      next: () => {
        const current = this.savedJobsSource.value;
        this.savedJobsSource.next(current.filter(j => j.id !== jobId));
      },
      error: (err) => console.error('فشل حذف الوظيفة', err)
    });
  }

  // لو عايزة دالة toggle (save + unsave) بعدين نقدر نضيفها
}