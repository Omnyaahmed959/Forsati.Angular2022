import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule,  TranslateModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent {
  // روابط السوشيال ميديا
  socialLinks = {
    instagram: 'https://instagram.com/forsati.eg',
    facebook: 'https://facebook.com/forsati.eg',
    linkedin: 'https://linkedin.com/forsati.eg',
    email: 'mailto:forsatieg@gmail.com'
  };
}