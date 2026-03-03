import { ILocation } from "@/app/shared/location.interface"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select"
import { useDashboard } from "../../ProviderContext"

interface LocationSelectProps {
  locationList: ILocation[]
  currentLocation: ILocation
}

export function LocationSelect({
  locationList,
  currentLocation,
}: LocationSelectProps) {
  const { setCurrentLocation } = useDashboard()
  const items = locationList.map((location) => location.id)
  function getLocationById(locationId: string) {
    return (
      locationList.find((location) => location.id === locationId) ||
      currentLocation
    )
  }
  return (
    <div className="h-full justify-center flex items-center px-4 hover:bg-black/10">
      <Select
        defaultValue={currentLocation.id}
        onValueChange={(value) => setCurrentLocation(getLocationById(value))}
      >
        <SelectTrigger className="w-full max-w-48 border-none shadow-none">
          <SelectValue>{currentLocation.address}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{currentLocation.address}</SelectLabel>
            {locationList.map((location) => (
              <SelectItem key={location.id} value={location.id}>
                <span>{location.address}</span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
