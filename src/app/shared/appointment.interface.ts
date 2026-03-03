import { hexToRgba } from "@/lib/utils"
import { ILocation } from "./location.interface"
import { IMaster } from "./master.interface"
import { IOrganisation } from "./organisation.interface"
import { IService } from "./service.interface"
import { IUser } from "./user.interface"

export interface IAppointment {
  id: string
  date: string
  startTime: string
  endTime: string
  status: AppointmentStatus
  totalPrice: number
  paid: boolean
  createdAt: string
  location: ILocation
  master: IMaster
  organisation: IOrganisation
  services: IService[]
  client: IUser
}

export interface IAppointmentInput {
  startTime: Date
  endTime: Date
  organisationId: string
  masterId: string
  serviceId: string
  locationId: string
  price: number
  paid: boolean
}

export enum AppointmentStatus {
  PLANNED = "PLANNED",
  CONFIRMED = "CONFIRMED",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export const AppointmentStatusUI = {
  [AppointmentStatus.PLANNED]: {
    label: "Планує",
    color: hexToRgba("#3dd666"),
  },
  [AppointmentStatus.CONFIRMED]: {
    label: "Підтвердив",
    color: hexToRgba("#47d2f5"),
  },
  [AppointmentStatus.IN_PROGRESS]: {
    label: "Прийшов",
    color: hexToRgba("#FC5C04"),
  },
  [AppointmentStatus.COMPLETED]: {
    label: "Завершив",
    color: hexToRgba("#04F609"),
  },
  [AppointmentStatus.CANCELLED]: {
    label: "Відмінив",
    color: hexToRgba("#F40404"),
  },
}
