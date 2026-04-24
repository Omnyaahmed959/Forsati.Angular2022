import { Component, OnInit } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

interface Testimonial {
  text: string;
  name: string;
  university: string;
  image: string;
}


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TranslateModule
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class HomeComponent implements OnInit {

  // ===== Language =====
  isArabic = false;

  // ===== Translated data =====
  cards: any[] = [];
  stats: any[] = [];

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {
    // تحميل البيانات أول مرة
    this.loadHomeData();

    // إعادة التحميل عند تغيير اللغة
    this.translate.onLangChange.subscribe(() => {
      this.loadHomeData();
      this.isArabic = this.translate.currentLang === 'ar';
    });

    this.isArabic = this.translate.currentLang === 'ar';
  }

  loadHomeData() {
    this.cards = this.translate.instant('HOME.CARDS');
    this.stats = this.translate.instant('HOME.STATS');
  }

  // ===== Testimonials =====
  testimonials: Testimonial[] = [ { text: 'لقد ساعدتني كثيراً قناة منى حول العالم في التعرف على منح جديدة في جامعاتي المفضلة وهولندا. وقد استطعت الحصول على منحة ممولة بالكامل في دولة قطر أخيراً.', name: 'Wessal Kamal', university: 'Qatar University', image: 'https://randomuser.me/api/portraits/women/44.jpg' }, { text: 'My name is Sarimawar from Indonesia. I have been accepted at AIU scholarship by the help of Grabscholarship (Menah Hawl Al\'alam). I highly appreciate their professional service.', name: 'Sara Mahmoud', university: 'Albukhary International University', image: 'https://randomuser.me/api/portraits/women/45.jpg' }, { text: 'في الأول كنت متوقع أن الموقع يعرض منى هو حقيقة، ولكن في الواقع المنح المعروضة بخلاف ذلك حقيقية حتى أنكم يمكنوا كل التفاصيل الخاصة بالعمر واللغة. شكراً لكم.', name: 'Hany Saad', university: 'German-Jordanian University', image: 'https://randomuser.me/api/portraits/men/46.jpg' }, { text: 'حصلت على منحة دراسية كاملة في ألمانيا بفضل الإرشادات الواضحة والدعم المستمر. شكرًا جزيلاً!', name: 'Amina Khalil', university: 'RWTH Aachen University', image: 'https://randomuser.me/api/portraits/women/32.jpg' }, { text: 'The platform helped me discover scholarships in Canada I never knew existed. Now I\'m studying at UBC!', name: 'Mouhamed Gamal', university: 'University of British Columbia', image: 'https://randomuser.me/api/portraits/men/75.jpg' }, { text: 'شكرًا لكم على التحديثات اليومية والمعلومات الدقيقة. حصلت على منحة في هولندا بسهولة!', name: 'Noor Al-Sayed', university: 'Delft University of Technology', image: 'https://randomuser.me/api/portraits/women/82.jpg' }, { text: 'I was lost until I found this service. Got accepted into Oxford with full funding. Life-changing!', name: 'Delara Goma', university: 'University of Oxford', image: 'https://randomuser.me/api/portraits/men/12.jpg' } ];

  currentIndex = 0;
  itemsToShow = 3;

  get visibleTestimonials(): Testimonial[] {
    const result: Testimonial[] = [];
    for (let i = 0; i < this.itemsToShow; i++) {
      const index = (this.currentIndex + i) % this.testimonials.length;
      result.push(this.testimonials[index]);
    }
    return result;
  }

  prevTestimonial() {
    this.currentIndex =
      (this.currentIndex - 1 + this.testimonials.length) %
      this.testimonials.length;
  }

  nextTestimonial() {
    this.currentIndex =
      (this.currentIndex + 1) %
      this.testimonials.length;
  }

  goToTestimonial(index: number) {
    this.currentIndex = index;
  }

  // ===== Change Language =====
  changeLang(lang: 'en' | 'ar') {
    this.translate.use(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    this.isArabic = lang === 'ar';
  }
}
