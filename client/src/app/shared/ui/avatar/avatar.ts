import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-avatar',
  imports: [],
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class Avatar {
  @Input() size: string = 'md';
  @Input() imageUrl?: string;
  @Input({ required: true }) name!: string;

  SIZE: Record<string, number> = {
    sm: 32,
    md: 40,
    lg: 56,
  };

  PADDING: Record<string, number> = {
    sm: 16,
    md: 20,
    lg: 28,
  };

  getFirstLetter(): string {
    const arrayName = this.name.split(' ', 2);
    let initial: string = '';
    arrayName.forEach((item) => (initial = initial + item[0]));
    return initial;
  }
}
