"use client"

import { useGetAppointmentsByLocationAndDate } from "@/hooks/queries/appointment/useGetAppByMasterAndDate"
import { useGetMastersByLocation } from "@/hooks/queries/master/useGetMasters"
import { Table } from "./components/table/Table"
import { TimeColumn } from "./components/table/TimeColumn"
import { useDashboard } from "./ProviderContext"

function generateTimeSlots(start: string, end: string, stepMinutes: number) {
  const slots: string[] = []
  let [h, m] = start.split(":").map(Number)
  const [endH, endM] = end.split(":").map(Number)

  while (h < endH || (h === endH && m <= endM)) {
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`)
    m += stepMinutes

    if (m >= 60) {
      m = 0
      h++
    }
  }

  return slots
}

const times = generateTimeSlots("09:00", "21:00", 30)

export function Dashboard() {
  const { currentLocation, currentDate, tableMode } = useDashboard()
  const { mastersData: masters = [], isLoading: loadingMaster } =
    useGetMastersByLocation(currentLocation?.id)

  const { isLoading, isFetching } = useGetAppointmentsByLocationAndDate(
    currentLocation?.id!,
    currentDate.toISOString(),
    tableMode,
  )

  return (
    <div className="flex relative">
      {(isLoading || isFetching) && (
        <div className="absolute w-full h-full z-100 flex justify-center items-center bg-black/10">
          <div>Грузіца</div>
        </div>
      )}
      <TimeColumn times={times} side="left" />
      <div
        className="grow "
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "200px",
          overflowX: "auto",
        }}
      >
        <Table masters={masters} times={times} />
      </div>
      <TimeColumn times={times} side="right" />
    </div>
  )
}
