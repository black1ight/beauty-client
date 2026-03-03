import { IAppointment } from "./appointment.interface"
import { ILocation } from "./location.interface"
import { IOrganisation } from "./organisation.interface"
import { IService } from "./service.interface"
import { ISpecialization } from "./specialization.interface"

export interface IMaster {
  id: string
  name: string
  color: string
  createdAt: string
  appointments: IAppointment[]
  organisation: IOrganisation
  locations: ILocation[]
  specializations: ISpecialization[]
  services: IService[]
}

export interface IMasterInput {
  name: string
  color: string
  organisationId: string
  locationId: string
}
