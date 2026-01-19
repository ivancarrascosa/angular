import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-formulario-personas',
  imports: [],
  templateUrl: './formulario-personas.html',
  styleUrl: './formulario-personas.css',
})
export class FormularioPersonas {
  nombre = signal('');
  apellidos = signal('');
  mensaje = signal('');

  saludar() {
    const nombreCompleto = `${this.nombre()} ${this.apellidos()}`.trim();
    if (nombreCompleto) {
      this.mensaje.set(`¡Hola ${nombreCompleto}! Bienvenido/a`);
    } else {
      this.mensaje.set('Por favor, introduce tu nombre');
    }
  }
}
