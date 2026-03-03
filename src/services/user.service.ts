import { IUser } from "@/app/shared/user.interface"
import { axiosWithAuth } from "../api/api.interceptor"

const USER = "users"

type UserType = {
  email: string
  password?: string
  name?: string
  phone?: string
  picture?: string
}

export const UserService = {
  async getProfile() {
    return await axiosWithAuth<IUser>({
      url: `${USER}/profile`,
      method: "GET",
    })
  },

  async update(data: UserType) {
    return await axiosWithAuth<IUser>({
      url: `${USER}/profile`,
      method: "PUT",
      data,
    })
  },
}
