import { OrganisationService } from "@/services/organisation.service"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

export const useGetOrganisationsByProvider = (
  providerId: string,
  searchTerm?: string,
) => {
  const {
    data: organisationsData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["get organisations", providerId],
    queryFn: () => OrganisationService.getByProviderId(providerId),
    enabled: !!providerId,
  })

  return useMemo(
    () => ({ organisationsData, isLoading, refetch }),
    [organisationsData, isLoading, refetch],
  )
}
