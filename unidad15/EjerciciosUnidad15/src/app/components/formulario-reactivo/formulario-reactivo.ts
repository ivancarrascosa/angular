import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-formulario-reactivo',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-reactivo.html',
  styleUrl: './formulario-reactivo.css',
})
export class FormularioReactivo implements OnInit {
  formulario!: FormGroup;

constructor() {

}

ngOnInit(): void {

this.formulario=new FormGroup(

{

nombre: new FormControl('',[Validators.required]),

apellidos:new FormControl('',[Validators.required])

}

);

}

saluda(){

if (this.formulario.valid){

alert('Hola ' + this.formulario.controls['nombre'].value + ' ' + this.formulario.controls['apellidos'].value);

}
}
}