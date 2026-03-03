import { AppointmentService } from "@/services/appointment.service"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

export const useGetAppointmentsByLocationAndDate = (
  locationId: string,
  date: string,
  tableMode: "DAY" | "WEEK",
) => {
  const {
    data: appointmentsData,
    isLoading,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["get appointments by location and date", locationId, date],
    queryFn: () => AppointmentService.getByLocationAndDate(locationId, date),
    enabled: tableMode === "DAY" && !!locationId && !!date,
    staleTime: 1000 * 60, // 1 минута, чтобы не refetch сразу
    refetchOnWindowFocus: false, // для теста
  })

  return useMemo(
    () => ({ appointmentsData, isLoading, isFetching, refetch }),
    [appointmentsData, isLoading, isFetching, refetch],
  )
}
