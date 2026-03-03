import { IAppointment } from "@/app/shared/appointment.interface"
import { ILocation } from "@/app/shared/location.interface"
import { IMaster } from "@/app/shared/master.interface"
import { IUser } from "@/app/shared/user.interface"
import { createContext, useContext, useState } from "react"

type DashboardContextType = {
  tableMode: "DAY" | "WEEK"
  setTableMode: (v: "DAY" | "WEEK") => void
  currentMaster: IMaster | null
  setCurrentMaster: (m: IMaster | null) => void
  alertAppointment: IAppointment | null
  setAlertAppointment: (a: IAppointment | null) => void
  currentLocation: ILocation | null
  setCurrentLocation: (location: ILocation) => void
  profile: IUser | null
  setProfile: (p: IUser | null) => void
  currentDate: Date
  setCurrentDate: (date: Date) => void
}

const DashboardContext = createContext<DashboardContextType | null>(null)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [tableMode, setTableMode] = useState<"DAY" | "WEEK">("DAY")
  const [currentMaster, setCurrentMaster] = useState<IMaster | null>(null)
  const [alertAppointment, setAlertAppointment] = useState<IAppointment | null>(
    null,
  )
  const [profile, setProfile] = useState<IUser | null>(null)

  const [currentLocation, setCurrentLocation] = useState<ILocation | null>(null)
  const [currentDate, setCurrentDate] = useState<Date>(new Date())

  return (
    <DashboardContext.Provider
      value={{
        tableMode,
        setTableMode,
        currentMaster,
        setCurrentMaster,
        alertAppointment,
        setAlertAppointment,
        currentLocation,
        setCurrentLocation,
        profile,
        setProfile,
        currentDate,
        setCurrentDate,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const ctx = useContext(DashboardContext)
  if (!ctx) throw new Error("useDashboard must be inside DashboardProvider")
  return ctx
}
