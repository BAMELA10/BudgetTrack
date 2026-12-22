import { Component, Input } from '@angular/core';
import { Category } from '../../../type';

@Component({
  selector: 'app-chip-category',
  imports: [],
  templateUrl: './chip-category.html',
  styleUrl: './chip-category.scss',
})
export class ChipCategory {
  @Input() categoryItem!: Category;

  getFirstLetter(): string {
    const arrayName = this.categoryItem.name.split(' ', 2);
    let initial: string = '';
    arrayName.forEach((item) => (initial = initial + item[0]));
    return initial;
  }

  get chipBackground(): string {
    const color = this.categoryItem.color || '#6B7280';
    return `color-mix(in oklab, ${color} 40%, transparent)`;
  }
}
