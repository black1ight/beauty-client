import {
  IMasterSpecialization,
  IMasterSpecializationInput,
  ISpecialization,
  ISpecializationInput,
} from "@/app/shared/specialization.interface"
import { axiosClassic, axiosWithAuth } from "../api/api.interceptor"

const SPECIALIZATION = "specializations"

export const SpecializationService = {
  async getAll() {
    const { data } = await axiosClassic<ISpecialization[]>({
      url: SPECIALIZATION,
      method: "GET",
    })
    return data
  },

  async getById(specializationId: number | string) {
    return await axiosWithAuth<ISpecialization>({
      url: `${SPECIALIZATION}/${specializationId}`,
      method: "GET",
    })
  },

  async create(data: ISpecializationInput) {
    return await axiosWithAuth<ISpecialization>({
      url: `${SPECIALIZATION}`,
      method: "POST",
      data,
    })
  },

  async attachMaster(data: IMasterSpecializationInput) {
    return await axiosWithAuth<IMasterSpecialization>({
      url: `${SPECIALIZATION}`,
      method: "POST",
      data,
    })
  },

  // async update(specializationId: string, data: IReviewInput) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${SPECIALIZATION}/${specializationId}`,
  // 		method: 'PUT',
  // 		data
  // 	})
  // },

  // async delete(specializationId: string) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${SPECIALIZATION}/${specializationId}`,
  // 		method: 'DELETE'
  // 	})
  // }
}
