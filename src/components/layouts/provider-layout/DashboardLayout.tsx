"use client"

import { useDashboard } from "@/app/(root)/provider/dashboard/ProviderContext"
import { useGetOrganisationsByProvider } from "@/hooks/queries/organisation/useGetOrganisations"
import { useProfile } from "@/hooks/queries/useProfile"
import { PropsWithChildren, useEffect } from "react"

export default function DashboardLayout({ children }: PropsWithChildren) {
  const { profile } = useProfile()
  const { setProfile, setCurrentLocation } = useDashboard()
  const { organisationsData: organisations } = useGetOrganisationsByProvider(
    profile?.provider.id!,
  )

  useEffect(() => {
    if (profile) {
      setProfile(profile)
    }
    if (organisations) {
      setCurrentLocation(organisations[0].locations[0])
    }
  }, [profile, setProfile, organisations])

  if (!profile) {
    return null
  }

  return <div className="grid grid-cols-6 h-screen">{children}</div>
}
