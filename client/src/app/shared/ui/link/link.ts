import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-link',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './link.html',
  styleUrl: './link.scss',
})
export class Link {
  @Input() href!: string;
  @Input() external = false;
}
