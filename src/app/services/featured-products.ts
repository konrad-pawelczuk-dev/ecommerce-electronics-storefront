import { Featured } from './../home/featured';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FeaturedProducts {
  private http = inject(HttpClient);

  getFeatured(): Observable<Featured[]> {
    return this.http.get<Featured[]>('featured.json');
  }
}
