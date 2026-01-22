import { Component } from '@angular/core';
import { ListadoPersonasComponent } from './components/listado-personas/listado-personas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListadoPersonasComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'CRUD Personas';
}
