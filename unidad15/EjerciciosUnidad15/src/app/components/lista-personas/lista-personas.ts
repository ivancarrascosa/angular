import { Component } from '@angular/core';

@Component({
  selector: 'app-lista-personas',
  imports: [],
  templateUrl: './lista-personas.html',
  styleUrl: './lista-personas.css',
})
export class ListaPersonas {
  nombres = NOMBRES;
}

export const NOMBRES: string[] = [
  "Fran Gitano",
  "Iván Carrascosa", 
  "Iván Zamora"
]