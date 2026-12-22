import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Icon } from '../icon/icon';
import { Check, LucideIconData } from 'lucide-angular';

export type CheckboxSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-checkbox',
  imports: [Icon],
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.scss',
})
export class Checkbox {

  @Input() checked: boolean = false;
  @Input() label?: string;
  @Input() disabled: boolean = false;
  @Input() size: CheckboxSize = 'md';
  Check: LucideIconData = Check;
  @Output() checkedChange = new EventEmitter<boolean>();
  @ViewChild('input', { static : true }) inputRef!: ElementRef<HTMLInputElement>;

  onChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.checked = input.checked;
    this.checkedChange.emit(this.checked);
  }
}
