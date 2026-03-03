import { IUser, Role } from "./user.interface"

export type AuthType = "login" | "register"

export interface IAuthForm {
  username: string
  email: string
  password: string
  phone: string
  role: Role
}

export interface IAuthResponse {
  user: IUser
  accessToken: string
}
