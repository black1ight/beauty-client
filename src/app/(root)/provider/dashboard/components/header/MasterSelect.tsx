import { IMaster } from "@/app/shared/master.interface"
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

interface MasterSelectProps {
  masterList: IMaster[]
  currentMaster: IMaster
}

export function MasterSelect({ masterList, currentMaster }: MasterSelectProps) {
  const { setCurrentMaster } = useDashboard()
  const items = masterList.map((master) => master.id)
  function getMasterById(masterId: string) {
    return masterList.find((master) => master.id === masterId) || currentMaster
  }
  return (
    <div className="px-4 h-full flex items-center bg-black/10 ml-auto">
      <Select
        defaultValue={currentMaster.id}
        onValueChange={(value) => setCurrentMaster(getMasterById(value))}
      >
        <SelectTrigger className="w-full max-w-48 border-none shadow-none">
          <SelectValue>{currentMaster.name}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{currentMaster.name}</SelectLabel>
            {masterList.map((master) => (
              <SelectItem key={master.id} value={master.id}>
                <span>{master.name}</span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
