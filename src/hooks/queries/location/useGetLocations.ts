import { LocationService } from "@/services/location.service"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

export const useGetLocations = (providerId?: string, searchTerm?: string) => {
  const {
    data: locationsData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["get locations by provider", providerId],
    queryFn: () => LocationService.getByProviderId(providerId!),
    enabled: !!providerId,
  })

  return useMemo(
    () => ({ locationsData, isLoading, refetch }),
    [locationsData, isLoading, refetch],
  )
}
