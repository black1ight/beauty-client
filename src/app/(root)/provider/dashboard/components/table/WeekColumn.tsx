import { IAppointment } from "@/app/shared/appointment.interface"
import { IMaster } from "@/app/shared/master.interface"
import { useGetAppointmentsByMasterAndDateForWeek } from "@/hooks/queries/appointment/useGetAppByMasterAndDateForWeek"
import { DayColumn, toMinutes } from "@/lib/utils"
import { useDashboard } from "../../ProviderContext"
import { AppointmentContent } from "./AppointmentContent"

export type BusyData = {
  time: string
  start: number
  end: number
  data: IAppointment
} | null

interface WeekColumnProps {
  times: string[]
  master: IMaster
  dayId: number

  day: DayColumn
  arrLength: number
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function WeekColumn({
  times,
  master,
  day,
  arrLength,
  dayId,
}: WeekColumnProps) {
  const { currentDate } = useDashboard()
  const { appointmentsData: appointmentsToWeek } =
    useGetAppointmentsByMasterAndDateForWeek(
      master.id,
      currentDate.toISOString(),
    )

  const workWindows: BusyData[] | undefined = appointmentsToWeek?.map(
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
    <div className="">
      {timeSlots.map((time, id) => {
        const busy = isSlotBusy(time.time)
        const slotHeight = busy ? (busy?.end - busy?.start) / 30 : 0

        return (
          <div
            key={`${time}+${id}`}
            className={`relative border-b border-l h-7 ${arrLength && dayId === arrLength - 1 && "border-r"} `}
          >
            {busy && isSameDay(day.date, new Date(busy.data.date!)) && (
              <AppointmentContent slotHeight={slotHeight} busy={busy} />
            )}
          </div>
        )
      })}
    </div>
  )
}
