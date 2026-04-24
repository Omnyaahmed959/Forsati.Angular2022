import { JobsComponent } from './pages/jobs/jobs';
import { JobDetailsComponent } from './pages/job-details/job-details';
import { ScholarshipsComponent } from './pages/scholarships/scholarships';
import { ScholarshipDetailsComponent } from './pages/scholarship-details/scholarship-details';
import { Dashboard } from './admin/dashboard/dashboard';
import { HomeComponent } from './home/home';
// import { HeaderComponent } from './core/components/header/header';
// import { FooterComponent } from './core/components/footer/footer';
import { AppLayoutComponent } from './app-layout/app-layout';
import { SignInComponent } from './auth/sign-in/sign-in';
import { SignupComponent } from './auth/sign-up/sign-up';
import { Routes } from '@angular/router';
import { ScholarshipAdminComponent } from './admin/dashboard/Scholarship-admin/scholarship-admin';

import { SavedJobsComponent } from './pages/save-job/save-job';
import { SavedScholarshipsComponent } from './pages/save-scholarship/save-scholarship';
import { SearchResultsComponent } from './pages/search-results/search-results';




export const routes: Routes = [
  {
    path: '', component: AppLayoutComponent, children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent, title: 'Forsati EG' },
      { path: 'jobs', component: JobsComponent },
      { path: 'jobs/:id', component: JobDetailsComponent },
      { path: 'scholarships', component: ScholarshipsComponent },
      { path: 'scholarships/:id', component: ScholarshipDetailsComponent },
      { path: 'sign-in', component: SignInComponent },
      { path: 'sign-up', component: SignupComponent },
      
      // { path: 'footer', component: FooterComponent },
      // { path: 'header', component: HeaderComponent },
      { path: 'save-job', component: SavedJobsComponent },
      { path: 'save-scholarship', component: SavedScholarshipsComponent },
    ]
  },

 
  { path: 'admin', component: Dashboard },
  {
    path: 'jobsadmin',
    loadComponent: () =>
      import('./admin/dashboard/jobs-admin/jobs-admin').then(m => m.JobsAdminComponent)
  },
  { path: 'scholarshipsadmin', component: ScholarshipAdminComponent },
  {
    path: 'supportadmin',
    loadComponent: () =>
      import('./admin/dashboard/support-admin/support-admin').then(m => m.SupportAdminComponent)
  },
  { path: 'search', component: SearchResultsComponent },

];
