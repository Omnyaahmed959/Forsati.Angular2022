// src/app/pages/saved-jobs/saved-jobs.component.ts  ← (النسخة الصحيحة 100%)

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SavedJobsService } from '../../services/saved-jobs.service'; // تأكدي من المسار
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-saved-jobs',
  standalone: true,
  imports: [CommonModule, RouterLink,  TranslateModule],
  templateUrl: './save-job.html',
  styleUrls: ['./save-job.css']
})
export class SavedJobsComponent implements OnInit {
onImageError($event: ErrorEvent) {
throw new Error('Method not implemented.');
}
  private savedJobsService = inject(SavedJobsService);

  savedJobs: any[] = [];   // ← هنا غيرنا Job[] لـ any[] مؤقتًا عشان نضمن ما يطلعش error

  ngOnInit(): void {
    // نحمل الوظائف المحفوظة من الـ API لما الصفحة تفتح
    this.savedJobsService.loadSavedJobs();
    

    // نستمع لأي تغيير في الـ Observable
    this.savedJobsService.savedJobs$.subscribe(jobs => {
      this.savedJobs = jobs;
    });
  }

  removeFromSaved(jobId: number) {
    // ده اللي هيحذف من الـ Backend ومن الواجهة تلقائي
    this.savedJobsService.unsaveJob(jobId);
  }

  clearAll() {
    // لو عايزة تمسحي الكل مرة واحدة (اختياري)
    this.savedJobs.forEach(job => this.removeFromSaved(job.id));
  }
}