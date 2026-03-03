"use client"

import { Calendar } from "@/components/ui/Calendar"
import { useGetLocations } from "@/hooks/queries/location/useGetLocations"
import { uk } from "react-day-picker/locale"
import { useDashboard } from "../../ProviderContext"
import { LocationSelect } from "../header/LocationSelect"

export function Sidebar() {
  const { currentLocation, profile, currentDate, setCurrentDate } =
    useDashboard()
  const { locationsData: locationList } = useGetLocations(profile?.provider.id)

  return (
    <div className="bg-black/80 h-full text-white">
      <div className="h-12 bg-black/10">
        {currentLocation && locationList && (
          <LocationSelect
            currentLocation={currentLocation}
            locationList={locationList}
          />
        )}
      </div>
      <Calendar
        mode="single"
        locale={uk}
        selected={currentDate}
        onSelect={(date) => setCurrentDate(date!)}
        className="w-full bg-white/5 text-white h-fit"
      />
    </div>
  )
}
