import { Injectable, Inject } from "@angular/core";
import { Persona } from "../Entities/Persona";
import { IRepositoryPersonas } from "../Repositories/IRepositoryPersonas";
import { REPOSITORY_PERSONAS_TOKEN } from "../../Core/tokens";

@Injectable()
export class PersonasUseCase {

    constructor(
        @Inject(REPOSITORY_PERSONAS_TOKEN)
        private repository: IRepositoryPersonas
    ) {}

    getListaPersonas(): Promise<Persona[]> {
        return this.repository.getListadoCompletoPersonas();
    }
}
