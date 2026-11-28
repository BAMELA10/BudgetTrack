import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BackgroundBeams } from './features/background-beams/background-beams';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BackgroundBeams],
  templateUrl: './app.html',
  styles: []
})
export class App {
}
