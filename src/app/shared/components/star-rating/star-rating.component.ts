import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="star-rating">
      @for (s of stars; track s) {
        <span
          class="star"
          [class.filled]="s <= (hovered() || value)"
          (mouseenter)="hovered.set(s)"
          (mouseleave)="hovered.set(0)"
          (click)="onRate(s)"
        >★</span>
      }
    </div>
  `
})
export class StarRatingComponent {
  @Input() value = 0;
  @Input() readonly = false;
  @Output() rated = new EventEmitter<number>();

  stars = [1, 2, 3, 4, 5];
  hovered = signal(0);

  onRate(s: number) {
    if (!this.readonly) this.rated.emit(s);
  }
}

@Component({
  selector: 'app-star-display',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="star-display">
      @for (s of stars; track s) {
        <span class="star" [class.filled]="s <= value">★</span>
      }
    </span>
  `
})
export class StarDisplayComponent {
  @Input() value = 0;
  stars = [1, 2, 3, 4, 5];
}
