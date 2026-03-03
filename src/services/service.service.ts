import { IService, IServiceInput } from "@/app/shared/service.interface"
import { axiosClassic, axiosWithAuth } from "../api/api.interceptor"

const SERVICE = "services"

export const ServiceService = {
  async getAll() {
    const { data } = await axiosClassic<IService[]>({
      url: SERVICE,
      method: "GET",
    })
    return data
  },

  async getById(serviceId: number | string) {
    return await axiosWithAuth<IService>({
      url: `${SERVICE}/${serviceId}`,
      method: "GET",
    })
  },

  async create(data: IServiceInput) {
    return await axiosWithAuth<IService>({
      url: `${SERVICE}`,
      method: "POST",
      data,
    })
  },

  // async update(serviceId: string, data: IReviewInput) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${SERVICE}/${serviceId}`,
  // 		method: 'PUT',
  // 		data
  // 	})
  // },

  // async delete(serviceId: string) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${SERVICE}/${serviceId}`,
  // 		method: 'DELETE'
  // 	})
  // }
}
