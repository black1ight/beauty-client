import { Button } from "@/components/ui/Button"
import { useGetMastersByLocation } from "@/hooks/queries/master/useGetMasters"
import { useEffect } from "react"
import { useDashboard } from "../../ProviderContext"
import { MasterSelect } from "./MasterSelect"

const TABLE_MODE_LIST = ["DAY", "WEEK"] as const

type DayKey = (typeof TABLE_MODE_LIST)[number]

const DAY_LABELS_UA: Record<DayKey, string> = {
  DAY: "День",
  WEEK: "Тиждень",
}

export function Header() {
  const {
    tableMode,
    setTableMode,
    currentMaster,
    setCurrentMaster,
    currentLocation,
    currentDate,
    setCurrentDate,
  } = useDashboard()

  const { mastersData: masters } = useGetMastersByLocation(currentLocation?.id)

  const formatDay = (date: Date) => {
    const formatted = new Intl.DateTimeFormat("uk-UA", {
      day: "numeric",
      month: "short",
      weekday: "long",
    }).format(date)
    return formatted
  }

  const setDay = (mode: "plus" | "minus") => {
    let newDate = currentDate
    if (mode === "plus") {
      newDate = new Date(currentDate.setDate(currentDate.getDate() + 1))
    } else {
      newDate = new Date(currentDate.setDate(currentDate.getDate() - 1))
    }
    setCurrentDate(newDate)
  }

  useEffect(() => {
    setCurrentMaster(masters ? masters[0] : null)
  }, [masters])
  return (
    <div className="bg-violet-400 h-12 flex gap-0.5 items-center text-white">
      {currentDate && (
        <div className="w-64 px-4 h-full flex justify-end gap-1 items-center bg-black/10">
          <span>{formatDay(currentDate)}</span>
          <div className="space-x-1">
            <Button
              onClick={() => setDay("minus")}
              variant="ghost"
              className="hover:bg-white/30 cursor-pointer"
            >
              <span>〈</span>
            </Button>
            <Button
              onClick={() => setDay("plus")}
              variant="ghost"
              className="hover:bg-white/30 cursor-pointer"
            >
              <span>〉</span>
            </Button>
          </div>
        </div>
      )}
      {TABLE_MODE_LIST.map((mode) => (
        <div
          onClick={() => setTableMode(mode)}
          key={mode}
          className={`h-full w-30 flex justify-center items-center px-4 select-none cursor-pointer hover:bg-black/10 ${mode === tableMode && "bg-black/10"}`}
        >
          {DAY_LABELS_UA[mode]}
        </div>
      ))}
      {masters?.length && currentMaster && tableMode === "WEEK" && (
        <MasterSelect masterList={masters} currentMaster={currentMaster} />
      )}
    </div>
  )
}
