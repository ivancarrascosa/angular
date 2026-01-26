import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonasService } from '../../services/personas.service';
import { Persona } from '../../models/persona';

@Component({
  selector: 'app-listado-personas',
  imports: [CommonModule],
  templateUrl: './listado-personas.html',
  styleUrl: './listado-personas.css',
})
export class ListadoPersonas implements OnInit {
  personas: Persona[] = [];
  cargando = true;
  error = '';

  constructor(private personasService: PersonasService) {}

  ngOnInit(): void {
    this.cargarPersonas();
  }

  cargarPersonas(): void {
    this.personasService.getPersonas().subscribe({
      next: (data) => {
        this.personas = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar las personas';
        this.cargando = false;
        console.error(err);
      }
    });
  }
}
