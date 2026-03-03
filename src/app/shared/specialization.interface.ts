import { IMaster } from "./master.interface"
import { IOrganisation } from "./organisation.interface"

export interface ISpecialization {
  id: string
  code: string
  name: string
  masters: IMaster[]
  organisation: IOrganisation
}

export interface IMasterSpecialization {
  master: IMaster
  specialization: ISpecialization
}

export interface ISpecializationInput {
  organisationId: string
  code: string
  name: string
}
export interface IMasterSpecializationInput {
  specializationId: string
  masterId: string
}
