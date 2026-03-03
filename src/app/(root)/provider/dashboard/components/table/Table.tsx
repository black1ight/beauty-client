import { IMaster } from "@/app/shared/master.interface"

import { getNext7Days } from "@/lib/utils"
import Image from "next/image"
import { useDashboard } from "../../ProviderContext"
import { DayColumn } from "./DayColumn"
import { WeekColumn } from "./WeekColumn"

interface TableHeaderProps {
  masters: IMaster[]
  times: string[]
}

export function Table({ masters, times }: TableHeaderProps) {
  const { tableMode, currentMaster, currentLocation, currentDate } =
    useDashboard()

  const days = getNext7Days(currentDate)

  if (tableMode === "WEEK" && currentMaster !== null) {
    return (
      <>
        {days.map((day, dayId, arr) => (
          <div className="" key={day.dateString}>
            <div className="flex items-center h-12 border-b border-l px-2.5 font-semibold text-sm text-black/50 ">
              {day.dayOfWeek}
            </div>
            <WeekColumn
              times={times}
              master={currentMaster}
              day={day}
              dayId={dayId}
              arrLength={arr.length}
            />
          </div>
        ))}
      </>
    )
  }

  if (tableMode === "DAY" && currentLocation) {
    return (
      <>
        {masters.map((master, masterId, arr) => (
          <div key={master.id}>
            <div
              className={`flex items-center gap-2 h-12 border-b border-l px-2.5 text-black/70 ${masterId === arr.length - 1 && "border-r"}`}
            >
              <span>
                <Image
                  className="rounded-full"
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{
                    width: "34px",
                    aspectRatio: "1/1",
                    objectFit: "cover",
                  }}
                  src={"https://placehold.co/400"}
                  alt={"client-photo"}
                />
              </span>
              {master.name}
            </div>
            <DayColumn
              times={times}
              masterId={masterId}
              master={master}
              location={currentLocation}
              arrLength={arr.length}
            />
          </div>
        ))}
      </>
    )
  }
}
