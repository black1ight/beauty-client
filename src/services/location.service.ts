import { ILocation, ILocationInput } from "@/app/shared/location.interface"
import { axiosClassic, axiosWithAuth } from "../api/api.interceptor"

const LOCATION = "locations"

export const LocationService = {
  async getAll() {
    const { data } = await axiosClassic<ILocation[]>({
      url: LOCATION,
      method: "GET",
    })
    return data
  },

  async getByProviderId(providerId: number | string) {
    const { data } = await axiosWithAuth<ILocation[]>({
      url: `${LOCATION}/byProvider/${providerId}`,
      method: "GET",
    })
    return data
  },
  async getById(locationId: number | string) {
    return await axiosWithAuth<ILocation>({
      url: `${LOCATION}/${locationId}`,
      method: "GET",
    })
  },

  async create(data: ILocationInput) {
    return await axiosWithAuth<ILocation>({
      url: `${LOCATION}`,
      method: "POST",
      data,
    })
  },

  // async update(locationId: string, data: IReviewInput) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${LOCATION}/${locationId}`,
  // 		method: 'PUT',
  // 		data
  // 	})
  // },

  // async delete(locationId: string) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${LOCATION}/${locationId}`,
  // 		method: 'DELETE'
  // 	})
  // }
}
