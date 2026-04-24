import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class JobsService {
  getAllJobs() {
    throw new Error('Method not implemented.');
  }
  
  private baseUrl = `${environment.apiUrl}/jobs`;

  constructor(private http: HttpClient) {}

  getJobs(filterType?: string, filterValue?: string, page: number = 1) {
    let params = new HttpParams().set('page', page);

    if (filterType) params = params.set('filterType', filterType);
    if (filterValue) params = params.set('filterValue', filterValue);

    return this.http.get(this.baseUrl, { params });
  }

  createJob(job: any) {
    return this.http.post(this.baseUrl, job);
  }

  updateJob(id: number, job: any) {
    return this.http.put(`${this.baseUrl}/${id}`, job);
  }

  deleteJob(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
