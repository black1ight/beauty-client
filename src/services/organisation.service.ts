import {
  IOrganisation,
  IOrganisationInput,
} from "@/app/shared/organisation.interface"
import { axiosClassic, axiosWithAuth } from "../api/api.interceptor"

const ORGANISATION = "organisations"

export const OrganisationService = {
  async getAll() {
    const { data } = await axiosClassic<IOrganisation[]>({
      url: ORGANISATION,
      method: "GET",
    })
    return data
  },

  async getByProviderId(providerId: number | string) {
    const organisation = await axiosWithAuth<IOrganisation[]>({
      url: `${ORGANISATION}/byProvider/${providerId}`,
      method: "GET",
    })
    return organisation.data
  },
  async getById(organisationId: number | string) {
    return await axiosWithAuth<IOrganisation>({
      url: `${ORGANISATION}/${organisationId}`,
      method: "GET",
    })
  },

  async create(data: IOrganisationInput) {
    return await axiosWithAuth<IOrganisation>({
      url: `${ORGANISATION}`,
      method: "POST",
      data,
    })
  },

  // async update(organisationId: string, data: IReviewInput) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${ORGANISATION}/${organisationId}`,
  // 		method: 'PUT',
  // 		data
  // 	})
  // },

  // async delete(organisationId: string) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${ORGANISATION}/${organisationId}`,
  // 		method: 'DELETE'
  // 	})
  // }
}
