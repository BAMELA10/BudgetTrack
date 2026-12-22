import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

type ButtonVariant = "primary" | "danger" | "success" | "ghost"
type ButtonSize = "sm" | "md" | "lg"
type RadiusSize = "default" | "none" | "sm" | "md" | "lg" | "full"
@Component({
  selector: 'app-button',
  imports: [CommonModule, RouterLink],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  @Input() size: ButtonSize = 'md';
  @Input() variant: ButtonVariant = 'primary';
  @Input() type: 'button' | 'submit' | 'link' | 'reset' = 'button';
  @Input() loading = false;
  @Input() disabled = false;
  @Input() iconOnly = true;
  @Input() href?: string;
  @Input() border: RadiusSize = 'lg';

  @Output() clicked = new EventEmitter<MouseEvent>();

  onClick(event: MouseEvent): void {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.clicked.emit(event);
  }
}
