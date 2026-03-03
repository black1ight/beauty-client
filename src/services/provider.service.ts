import { IProvider, IProviderInput } from "@/app/shared/provider.interface"
import { axiosClassic, axiosWithAuth } from "../api/api.interceptor"

const PROVIDERS = "providers"

export const ProviderService = {
  async getAll() {
    const { data } = await axiosClassic<IProvider[]>({
      url: PROVIDERS,
      method: "GET",
    })
    return data
  },

  async getById(providerId: number | string) {
    return await axiosWithAuth<IProvider>({
      url: `${PROVIDERS}/${providerId}`,
      method: "GET",
    })
  },

  async create(data: IProviderInput) {
    return await axiosWithAuth<IProvider>({
      url: `${PROVIDERS}`,
      method: "POST",
      data,
    })
  },

  // async update(providerId: string, data: IReviewInput) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${PROVIDER}/${providerId}`,
  // 		method: 'PUT',
  // 		data
  // 	})
  // },

  // async delete(providerId: string) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${PROVIDER}/${providerId}`,
  // 		method: 'DELETE'
  // 	})
  // }
}
