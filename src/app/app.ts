import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Index } from './pages/index';
import { Schedule } from './pages/schedule/schedule';
import { Register } from './pages/register/register';
import { Catalogue } from './pages/catalogue/catalogue';

@Component({
  imports: [RouterOutlet, Index, Catalogue, Register, Schedule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('DIW-T1-29');
}
