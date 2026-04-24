// support-admin.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-support-admin',
  standalone: true,
  imports: [],
  templateUrl: './support-admin.html',
  styleUrls: ['./support-admin.css'],
})


export class SupportAdminComponent {
  // إيميل الشركة (يمكنك تغييره)
  companyEmail = 'forsatieg@gmail.com';

  // فتح الإيميل في عميل البريد الافتراضي
  openEmail() {
    window.location.href = `mailto:${this.companyEmail}?subject=Support%20Request`;
  }
}