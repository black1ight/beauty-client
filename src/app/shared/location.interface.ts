import { IAppointment } from "./appointment.interface"
import { IMaster } from "./master.interface"
import { IOrganisation } from "./organisation.interface"

export interface ILocation {
  id: string
  name: string
  address: string
  providerId: string
  appointments: IAppointment[]
  organisation: IOrganisation
  masters: IMaster[]
}

export interface ILocationInput {
  name: string
  address: string
  providerId: string
  organisationId: string
}
