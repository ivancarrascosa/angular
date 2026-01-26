import { Component } from '@angular/core';
import { ListadoPersonas } from './components/listado-personas/listado-personas';

@Component({
  selector: 'app-root',
  imports: [ListadoPersonas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Ejercicio HTTPClient';
}
