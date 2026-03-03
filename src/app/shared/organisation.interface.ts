import { IAppointment } from "./appointment.interface"
import { ILocation } from "./location.interface"
import { IMaster } from "./master.interface"
import { IProvider } from "./provider.interface"
import { IService } from "./service.interface"
import { ISpecialization } from "./specialization.interface"

export interface IOrganisation {
  id: string
  slug: string
  name: string
  providerId: string
  createdAt: string
  updatedAt: string
  appointments: IAppointment[]
  locations: ILocation[]
  masters: IMaster[]
  provider: IProvider
  services: IService[]
  specializations: ISpecialization[]
}

export interface IOrganisationInput {
  name: string
  providerId: string
}
