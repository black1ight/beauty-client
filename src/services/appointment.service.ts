import {
  IAppointment,
  IAppointmentInput,
} from "@/app/shared/appointment.interface"
import { axiosClassic, axiosWithAuth } from "../api/api.interceptor"

const APPOINTMENT = "appointments"

export const AppointmentService = {
  async getAll() {
    const { data } = await axiosClassic<IAppointment[]>({
      url: APPOINTMENT,
      method: "GET",
    })
    return data
  },

  async getByLocationAndDate(locationId: string, date: string) {
    const { data } = await axiosClassic<IAppointment[]>({
      url: `${APPOINTMENT}/day?locationId=${locationId}&date=${date}`,
      method: "GET",
    })
    return data
  },

  async getByMasterAndDateForWeek(masterId: string, date: string) {
    const { data } = await axiosClassic<IAppointment[]>({
      url: `${APPOINTMENT}/week?masterId=${masterId}&date=${date}&mode=week`,
      method: "GET",
    })
    return data
  },

  async getById(appointmentId: number | string) {
    return await axiosWithAuth<IAppointment>({
      url: `${APPOINTMENT}/${appointmentId}`,
      method: "GET",
    })
  },

  async create(data: IAppointmentInput) {
    return await axiosWithAuth<IAppointment>({
      url: `${APPOINTMENT}`,
      method: "POST",
      data,
    })
  },

  // async update(appointmentId: string, data: IReviewInput) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${APPOINTMENT}/${appointmentId}`,
  // 		method: 'PUT',
  // 		data
  // 	})
  // },

  // async delete(appointmentId: string) {
  // 	return await axiosWithAuth<IReview>({
  // 		url: `${APPOINTMENT}/${appointmentId}`,
  // 		method: 'DELETE'
  // 	})
  // }
}
