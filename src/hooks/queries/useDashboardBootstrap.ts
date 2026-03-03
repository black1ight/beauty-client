import { useGetProviders } from "./provider/useGetProvider"
import { useProfile } from "./useProfile"

export const useDashboardBootstrap = () => {
  const profile = useProfile()

  const providers = useGetProviders(profile.profile?.id)

  const locations = useLocations(providers.data)

  const appointments = useAppointments(locations.data)

  const isLoading =
    profile.isLoading ||
    providers.isLoading ||
    locations.isLoading ||
    appointments.isLoading

  const isError =
    profile.isError ||
    providers.isError ||
    locations.isError ||
    appointments.isError

  return {
    profile: profile.data,
    providers: providers.data,
    locations: locations.data,
    appointments: appointments.data,
    isLoading,
    isError,
  }
}
