import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Book } from '../../shared/models/models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BooksService {
  private readonly base = `${environment.apiUrl}/books`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Book[]>(this.base);
  }

  getOne(id: number) {
    return this.http.get<Book>(`${this.base}/${id}`);
  }

  create(formData: FormData) {
    return this.http.post<Book>(this.base, formData);
  }

  update(id: number, formData: FormData) {
    return this.http.patch<Book>(`${this.base}/${id}`, formData);
  }

  delete(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }

  getImageUrl(path: string | null): string {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return `${environment.apiUrl.replace('/api', '')}${path}`;
  }
}
