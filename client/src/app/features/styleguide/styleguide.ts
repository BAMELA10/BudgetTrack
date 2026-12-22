import { Component } from '@angular/core';
import { Icon } from '../../shared/ui/icon/icon';
import { LucideIconData, Settings } from 'lucide-angular';
import { Avatar } from '../../shared/ui/avatar/avatar';
import { Button, ChipCategory, Link, Logo, PastilType, Checkbox } from '../../shared/ui';
import { Category } from '../../type';

@Component({
  selector: 'app-styleguide',
  imports: [Icon, Avatar, PastilType, Logo, ChipCategory, Link, Button, Checkbox],
  standalone: true,
  templateUrl: './styleguide.html',
})
export class Styleguide {
  Settings: LucideIconData = Settings;
  category: Category = {
    id: 'fsfqsdfqsd',
    name: 'categoryOne',
    color: '#7E22CE',
    userId: "userid1",
  };
}
