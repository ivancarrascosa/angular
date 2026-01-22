import { InjectionToken } from '@angular/core';
import { IRepositoryPersonas } from '../Domain/Repositories/IRepositoryPersonas';
import { IPersonasUseCase } from '../Domain/Interfaces/IPersonasUseCase';

// Token para inyectar la implementación del repositorio de personas
export const REPOSITORY_PERSONAS_TOKEN = new InjectionToken<IRepositoryPersonas>('IRepositoryPersonas');

// Token para inyectar la implementación del UseCase de personas
export const PERSONAS_USECASE_TOKEN = new InjectionToken<IPersonasUseCase>('IPersonasUseCase');
