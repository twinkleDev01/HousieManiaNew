import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  constructor(private http: HttpClient) { }
   baseUrl = environment.baseUrl;

   post(url: string, data: any, options?: any): Observable<any> {
    return this.http.post(this.baseUrl+url, data);
  }
 
}
