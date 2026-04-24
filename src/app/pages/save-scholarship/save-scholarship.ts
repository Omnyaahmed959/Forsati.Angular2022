// src/app/pages/saved-scholarships/saved-scholarships.component.ts

import { Component, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SavedScholarshipsService } from '../../services/saved-scholarships.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-saved-scholarships',
  standalone: true,
  imports: [CommonModule, RouterLink,TranslateModule],
  templateUrl: './save-scholarship.html',
  styleUrls: ['./save-scholarship.css']
})
export class SavedScholarshipsComponent {
  private service: SavedScholarshipsService = inject(SavedScholarshipsService);
  savedScholarships = this.service.getSavedScholarships();

  constructor() {
    // تحديث تلقائي لو حصل حفظ من صفحة تانية
    effect(() => {
      this.savedScholarships = this.service.getSavedScholarships();
    });
  }

  remove(id: number) {
    this.service.toggleSave(id);
  }

  clearAll() {
    this.service.clearAll();
  }
}