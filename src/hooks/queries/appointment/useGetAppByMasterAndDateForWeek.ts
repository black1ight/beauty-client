import { AppointmentService } from "@/services/appointment.service"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"

export const useGetAppointmentsByMasterAndDateForWeek = (
  masterId: string,
  date: string,
) => {
  const {
    data: appointmentsData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["get appointments by master and date for week", masterId],
    queryFn: () => AppointmentService.getByMasterAndDateForWeek(masterId, date),
    enabled: !!masterId,
  })

  return useMemo(
    () => ({ appointmentsData, isLoading, refetch }),
    [appointmentsData, isLoading, refetch],
  )
}
