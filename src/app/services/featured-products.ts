import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Featured } from '../home/featured';

@Injectable({
  providedIn: 'root',
})
export class FeaturedProducts {
  private readonly http = inject(HttpClient);

  getFeatured(): Observable<Featured[]> {
    return this.http.get<Featured[]>('featured.json');
  }
}
