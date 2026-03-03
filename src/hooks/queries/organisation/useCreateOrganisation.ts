import { IOrganisationInput } from "@/app/shared/organisation.interface"
import { PROVIDER_URL } from "@/config/url.config"
import { OrganisationService } from "@/services/organisation.service"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/router"
import { useMemo } from "react"
import toast from "react-hot-toast"

export const useCreateOrganisation = () => {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { mutate: createOrganisation, isPending: isLoadingCreate } =
    useMutation({
      mutationKey: ["create organisation"],
      mutationFn: (data: IOrganisationInput) =>
        OrganisationService.create(data),
      onSuccess() {
        queryClient.invalidateQueries({
          queryKey: ["get organisations"],
        })
        toast.success("Товар створено")
        router.push(PROVIDER_URL.dashboard())
      },
      onError() {
        toast.error("Помилка при створенні товару")
      },
    })

  return useMemo(
    () => ({
      createOrganisation,
      isLoadingCreate,
    }),
    [createOrganisation, isLoadingCreate],
  )
}
