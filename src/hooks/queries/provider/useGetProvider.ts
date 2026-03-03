import { ProviderService } from "@/services/provider.service"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

export const useGetProviders = (userId?: string, searchTerm?: string) => {
  const {
    data: providersData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["get providers by provider"],
    queryFn: () => ProviderService.getAll(),
    enabled: !!userId,
  })

  return useMemo(
    () => ({ providersData, isLoading, refetch }),
    [providersData, isLoading, refetch],
  )
}
