import { Injectable, signal } from '@angular/core';
import { AuthService } from './auth.service';

export interface RatingEntry {
  userId: number;
  userName: string;
  bookId: number;
  bookTitle: string;
  rating: number;
}

@Injectable({ providedIn: 'root' })
export class RatingsService {
  private readonly KEY = 'burrito_ratings';

  private _ratings = signal<RatingEntry[]>(this.load());

  constructor(private auth: AuthService) {}

  getAll(): RatingEntry[] {
    return this._ratings();
  }

  getUserRating(bookId: number): number {
    const userId = this.auth.currentUser()?.id;
    if (!userId) return 0;
    return this._ratings().find(r => r.userId === userId && r.bookId === bookId)?.rating ?? 0;
  }

  setRating(bookId: number, bookTitle: string, rating: number) {
    const user = this.auth.currentUser();
    if (!user) return;

    const current = this._ratings().filter(
      r => !(r.userId === user.id && r.bookId === bookId)
    );
    const updated = [...current, { userId: user.id, userName: user.nombre, bookId, bookTitle, rating }];
    this._ratings.set(updated);
    localStorage.setItem(this.KEY, JSON.stringify(updated));
  }

  getAffinities(): Array<{ titulo: string; lector: string; suRating: number; miRating: number; diferencia: number }> {
    const user = this.auth.currentUser();
    if (!user) return [];

    const myRatings = this._ratings().filter(r => r.userId === user.id);
    const others = this._ratings().filter(r => r.userId !== user.id);

    const results: Array<{ titulo: string; lector: string; suRating: number; miRating: number; diferencia: number }> = [];

    for (const other of others) {
      const mine = myRatings.find(r => r.bookId === other.bookId);
      if (mine) {
        const diferencia = Math.abs(mine.rating - other.rating);
        if (diferencia <= 1) { // Solo usuarios muy afines (diferencia <= 1 estrella)
          results.push({
            titulo: other.bookTitle,
            lector: other.userName,
            suRating: other.rating,
            miRating: mine.rating,
            diferencia
          });
        }
      }
    }

    return results.sort((a, b) => a.diferencia - b.diferencia);
  }

  getAverageRating(): number {
    const all = this._ratings();
    if (!all.length) return 0;
    return all.reduce((sum, r) => sum + r.rating, 0) / all.length;
  }

  private load(): RatingEntry[] {
    try {
      return JSON.parse(localStorage.getItem(this.KEY) ?? '[]');
    } catch {
      return [];
    }
  }
}
