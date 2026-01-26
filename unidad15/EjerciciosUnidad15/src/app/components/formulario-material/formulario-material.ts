import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario-material',
  imports: [MatFormFieldModule, MatCardModule, MatInputModule, ReactiveFormsModule, CommonModule],
  templateUrl: './formulario-material.html',
  styleUrl: './formulario-material.css',
})
export class FormularioMaterial {
  formulario = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(4)]),
    apellidos: new FormControl('', [Validators.required])
  });

  saluda() {
    if (this.formulario.valid) {
      alert('Hola ' + this.formulario.controls['nombre'].value + ' ' + this.formulario.controls['apellidos'].value);
    }
  }
}
