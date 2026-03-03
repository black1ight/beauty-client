import {
  AppointmentStatusUI,
  IAppointment,
} from "@/app/shared/appointment.interface"
import Image from "next/image"

interface PopoverContentProps {
  appointment: IAppointment
}

export function AppointmentPopoverContent({
  appointment,
}: PopoverContentProps) {
  return (
    <div className="divide-y-2 text-black/70 text-sm">
      <div className="flex flex-col gap-2 py-2">
        <span className="text-2xl">
          <span>🕗</span> {appointment.startTime} - {appointment.endTime}
        </span>
        <span
          style={{
            backgroundColor: `${AppointmentStatusUI[appointment.status].color}`,
          }}
          className={"text-center px-4 py-1 font-semibold"}
        >
          {AppointmentStatusUI[appointment.status].label}
        </span>
      </div>
      <div className="py-2">
        <div className="flex justify-between items-center gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-black/50 text-sm">Клієнт:</span>
            <span className="font-semibold">{appointment.client.username}</span>
            <span>{appointment.client.phone || "+380505712709"}</span>
          </div>
          <Image
            className=""
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "60px", aspectRatio: "1/1", objectFit: "cover" }}
            src={appointment.client.picture || "https://placehold.co/400"}
            alt={"client-photo"}
          />
        </div>
      </div>
      <div className="py-2 space-y-1">
        <span className="text-black/50 text-sm">Послуги:</span>
        {appointment.services.map((s) => (
          <div key={s.id} className="flex justify-between gap-4">
            <span className="font-semibold">{s.name}</span>
            <span className="text-nowrap">{s.price} грн</span>
          </div>
        ))}
      </div>
      <div className="py-2 flex justify-between items-center">
        <span className="text-black/50 text-sm">До сплати:</span>
        <span className="text-2xl">
          {appointment.paid ? "Сплачено" : appointment.totalPrice + " " + "грн"}
        </span>
      </div>
    </div>
  )
}
