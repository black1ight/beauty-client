import { IAppointment } from "@/app/shared/appointment.interface"
import { ILocation } from "@/app/shared/location.interface"
import { IMaster } from "@/app/shared/master.interface"
import { useGetAppointmentsByLocationAndDate } from "@/hooks/queries/appointment/useGetAppByMasterAndDate"
import { toMinutes } from "@/lib/utils"
import { useDashboard } from "../../ProviderContext"
import { AppointmentContent } from "./AppointmentContent"

type BusyData = {
  time: string
  start: number
  end: number
  data: IAppointment
} | null

interface DayColumnProps {
  times: string[]
  masterId: number
  master: IMaster
  location: ILocation
  arrLength: number
}

export function DayColumn({
  times,
  master,
  location,
  masterId,
  arrLength,
}: DayColumnProps) {
  const { currentDate } = useDashboard()
  const { appointmentsData: appointmentsToday } =
    useGetAppointmentsByLocationAndDate(location.id, currentDate.toISOString())

  const workWindows: BusyData[] | undefined = appointmentsToday?.map(
    (item) => ({
      time: item.startTime,
      start: toMinutes(item.startTime),
      end: toMinutes(item.endTime),
      data: item,
    }),
  )

  const timeSlots = times.map((time) => ({ time, minutes: toMinutes(time) }))

  const isSlotBusy = (timeSlot: string): BusyData | null => {
    let busyData: BusyData = null

    workWindows?.some((a) => {
      if (a && timeSlot === a.time) {
        busyData = a
      }
    })

    return busyData
  }

  return (
    <div>
      {timeSlots.map((time, id) => {
        const busy = isSlotBusy(time.time)
        const slotHeight = busy ? (busy?.end - busy?.start) / 30 : 0

        return (
          <div
            key={`${time}+${id}`}
            className={`relative border-b border-l h-7 ${arrLength && masterId === arrLength - 1 && "border-r"} `}
          >
            {busy && busy.data.master.id === master.id && (
              <AppointmentContent slotHeight={slotHeight} busy={busy} />
            )}
          </div>
        )
      })}
    </div>
  )
}
