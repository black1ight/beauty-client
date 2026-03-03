import { IProviderInput } from "@/app/shared/provider.interface"
import { PROVIDER_URL } from "@/config/url.config"
import { ProviderService } from "@/services/provider.service"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/router"
import { useMemo } from "react"
import toast from "react-hot-toast"

export const useCreateProvider = () => {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { mutate: createProvider, isPending: isLoadingCreate } = useMutation({
    mutationKey: ["create provider"],
    mutationFn: (data: IProviderInput) => ProviderService.create(data),
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["get providers for store dashboard"],
      })
      toast.success("Товар створено")
      router.push(PROVIDER_URL.home())
    },
    onError() {
      toast.error("Помилка при створенні товару")
    },
  })

  return useMemo(
    () => ({
      createProvider,
      isLoadingCreate,
    }),
    [createProvider, isLoadingCreate],
  )
}
