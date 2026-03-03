import { IAppointment } from "./appointment.interface"
import { IMaster } from "./master.interface"
import { IOrganisation } from "./organisation.interface"

export interface IService {
  id: string
  name: string
  price: number
  durationMin: number
  createdAt: string
  appointments: IAppointment[]
  organisation: IOrganisation
  masters: IMaster[]
}

export interface IServiceInput {
  name: string
  price: number
  durationMin: number
  organisationId: string
}
