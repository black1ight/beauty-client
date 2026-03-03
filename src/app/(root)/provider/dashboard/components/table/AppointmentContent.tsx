import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover"
import { hexToRgba } from "@/lib/utils"
import { useState } from "react"
import { AppointmentPopoverContent } from "./AppointmentPopoverContent"
import { BusyData } from "./WeekColumn"

interface AppointmentContentProps {
  slotHeight: number
  busy: BusyData
}

export function AppointmentContent({
  slotHeight,
  busy,
}: AppointmentContentProps) {
  const [openPopover, setOpenPopover] = useState(false)

  return (
    <Popover open={openPopover} onOpenChange={setOpenPopover}>
      <PopoverTrigger asChild>
        <div
          onClick={() => setOpenPopover(true)}
          className={`text-sm text-black/70 absolute top-0 left-0 z-10 flex flex-col cursor-pointer`}
          style={{
            backgroundColor: `${hexToRgba(busy?.data.master.color || "#ffffff", 0.5)}`,
            width: "100%",
            height: `calc(28px * ${slotHeight}`,
          }}
        >
          <div
            style={{
              backgroundColor: `${busy?.data.master.color}`,
            }}
            className="h-7 font-semibold flex justify-between px-2 py-0.5"
          >
            <span className="w-1/2 text-nowrap overflow-hidden text-ellipsis">
              {busy?.data.client.username}
            </span>
            <span>
              {busy?.data.startTime} - {busy?.data.endTime}
            </span>
          </div>
          {slotHeight > 1 &&
            busy?.data.services.map((s) => (
              <span
                className="h-7 px-2 py-0.5 w-full text-nowrap overflow-hidden text-ellipsis"
                key={s.name}
              >
                {s.name}
              </span>
            ))}
        </div>
      </PopoverTrigger>
      <PopoverContent
        side="left"
        align="start"
        className="shadow-2xl rounded-none"
      >
        <AppointmentPopoverContent appointment={busy?.data!} />
      </PopoverContent>
    </Popover>
  )
}
