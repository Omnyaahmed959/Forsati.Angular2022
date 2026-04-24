import { Component } from '@angular/core';
//import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../core/components/header/header';
import { FooterComponent } from '../core/components/footer/footer';

@Component({
  selector: 'layout',
  standalone: true,
  imports: [ RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app-layout.html',
  styleUrls: ['./app-layout.css']
})
export class AppLayoutComponent {}
