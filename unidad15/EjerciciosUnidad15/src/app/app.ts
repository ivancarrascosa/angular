import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive, RouterLink } from '@angular/router';
import { ProgressSpinner } from "./components/progress-spinner/progress-spinner";
import { RadioButton } from './components/radio-button/radio-button';
import { Slider } from "./components/slider/slider";
import { DatePicker } from "./components/date-picker/date-picker";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, RouterLinkWithHref, RouterLinkActive, ProgressSpinner, RadioButton, Slider, DatePicker],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('HolaMundoAngular');
}
