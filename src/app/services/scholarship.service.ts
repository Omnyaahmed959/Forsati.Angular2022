// src/app/services/scholarship.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Scholarship {
  id: number;
  title: string;
  type: 'Full' | 'Partial' | 'Merit' | string;
  university: string;
  country: string;
  description: string;
  postedDate: string;
  deadline: string;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class ScholarshipService {
  private baseUrl = `${environment.apiUrl}/scholarships`;

  constructor(private http: HttpClient) {}

  getScholarships(filterType?: string, filterValue?: string, page: number = 1): Observable<Scholarship[]> {
    let params = new HttpParams().set('page', page.toString());
    if (filterType) params = params.set('filterType', filterType);
    if (filterValue) params = params.set('filterValue', filterValue);
    return this.http.get<Scholarship[]>(this.baseUrl, { params });
  }

  getById(id: number) {
    return this.http.get<Scholarship>(`${this.baseUrl}/${id}`);
  }
}
