import { Routes } from '@angular/router';
import { TablaPersonas } from './components/tabla-personas/tabla-personas';
import { FormularioPersonas } from './components/formulario-personas/formulario-personas';
import { ListaPersonas } from './components/lista-personas/lista-personas';
import { FormularioReactivo } from './components/formulario-reactivo/formulario-reactivo';
export const routes: Routes = [
    {path: 'tabla', component: TablaPersonas},
    {path: '', component: TablaPersonas},
    {path: 'formulario', component: FormularioPersonas},
    {path: "lista", component: ListaPersonas},
    {path: "formularioReactivo", component: FormularioReactivo}
];
