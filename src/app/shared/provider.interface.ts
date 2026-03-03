import { IOrganisation } from "./organisation.interface"
import { IUser } from "./user.interface"

export interface IProvider {
  id: string
  name: string
  description: string
  userId?: string
  createdAt: string
  updatedAt: string
  organisations: IOrganisation[]
  user: IUser
}

export interface IProviderInput {
  name: string
  description: string
}
