import { axiosClassic } from "@/api/api.interceptor"
import { IAuthForm, IAuthResponse } from "@/app/shared/auth.interface"
import { API_URL } from "@/config/api.config"
import { saveTokenStorage } from "./auth.helper"

export const AuthService = {
  async main(type: "login" | "register", data: IAuthForm) {
    const response = await axiosClassic<IAuthResponse>({
      url: API_URL.auth(type),
      method: "POST",
      data,
    })

    if (response.data.accessToken) {
      saveTokenStorage(response.data.accessToken)
    }
    return response.data
  },
  async getNewToken() {
    const response = await axiosClassic<IAuthResponse>({
      url: API_URL.auth("login/access-token"),
      method: "POST",
    })

    if (response.data.accessToken) {
      saveTokenStorage(response.data.accessToken)
    }
    return response.data
  },

  async logout() {
    return await axiosClassic({
      url: API_URL.auth("logout"),
      method: "POST",
    })
  },
}
