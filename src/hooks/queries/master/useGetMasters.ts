import { MasterService } from "@/services/master.service"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

export const useGetMastersByLocation = (locationId?: string) => {
  const {
    data: mastersData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["get masters by location", locationId],
    queryFn: () => MasterService.getByLocation(locationId!),
    enabled: !!locationId,
  })

  return useMemo(
    () => ({ mastersData, isLoading, refetch }),
    [mastersData, isLoading, refetch],
  )
}
