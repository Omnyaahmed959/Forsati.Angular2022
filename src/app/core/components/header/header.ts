import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, TranslateModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {

  searchQuery = '';

  // User Menu
  showUserMenu = false;
  isLoggedIn = false; 
  username = "User";  

  // Save Menu
  showSaveMenu = false;
  isHeartActive = false;

  constructor(private router: Router) {}

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
    this.showSaveMenu = false;
  }

  toggleSaveMenu() {
    this.showSaveMenu = !this.showSaveMenu;
    this.showUserMenu = false;
    this.isHeartActive = !this.isHeartActive;
  }

  closeMenus() {
    this.showUserMenu = false;
    this.showSaveMenu = false;
  }

  // ===== Search Function =====
  onSearch() {
    const query = this.searchQuery.trim();
    if(query) {
      // التوجه لصفحة البحث مع ارسال القيمة كـ query param
      this.router.navigate(['/search'], { queryParams: { q: query } });
    }
  }
}
