import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { REPOSITORY_PERSONAS_TOKEN } from './Core/tokens';
import { PersonasRepositoryAzure } from './Data/Repositories/PersonasRepositoryAzure';
import { PersonasUseCase } from './Domain/UseCases/PersonasUseCase';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Inyección de dependencias - Cambia PersonasRepositoryAzure por PersonasRepository para usar mock
    { provide: REPOSITORY_PERSONAS_TOKEN, useClass: PersonasRepositoryAzure },
    PersonasUseCase,
  ]
};
