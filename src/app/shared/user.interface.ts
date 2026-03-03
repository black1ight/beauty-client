import { IProvider } from "./provider.interface"

export enum Role {
  ADMIN = "ADMIN",
  CLIENT = "CLIENT",
  PROVIDER = "PROVIDER",
}

export interface IUser {
  id: string
  username: string
  email: string
  phone: string
  picture: string | null
  role: Role
  provider: IProvider
}
