import { IMaster, IMasterInput } from "@/app/shared/master.interface"
import { axiosClassic, axiosWithAuth } from "../api/api.interceptor"

const MASTER = "masters"

export const MasterService = {
  async getAll() {
    const { data } = await axiosClassic<IMaster[]>({
      url: MASTER,
      method: "GET",
    })
    return data
  },

  async getById(masterId: number | string) {
    return await axiosWithAuth<IMaster>({
      url: `${MASTER}/${masterId}`,
      method: "GET",
    })
  },
  async getByLocation(locationId: number | string) {
    const mastersData = await axiosWithAuth<IMaster[]>({
      url: `${MASTER}/byLocation/${locationId}`,
      method: "GET",
    })
    return mastersData.data
  },

  async create(data: IMasterInput) {
    return await axiosWithAuth<IMaster>({
      url: `${MASTER}`,
      method: "POST",
      data,
    })
  },

  // async update(masterId: string, data: IReviewInput) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${MASTER}/${masterId}`,
  // 		method: 'PUT',
  // 		data
  // 	})
  // },

  // async delete(masterId: string) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${MASTER}/${masterId}`,
  // 		method: 'DELETE'
  // 	})
  // }
}
