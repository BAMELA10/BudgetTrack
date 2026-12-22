import { Component, Input } from '@angular/core';
import { Icon } from '../icon/icon';
import { LucideIconData, ArrowUp, ArrowDown } from 'lucide-angular';
@Component({
  selector: 'app-pastil-type',
  imports: [Icon],
  templateUrl: './pastil-type.html',
  styleUrl: './pastil-type.scss',
})
export class PastilType {
  @Input() name!: 'income' | 'expense';
  arrowUp: LucideIconData = ArrowUp;
  arrowDown: LucideIconData = ArrowDown;
}
