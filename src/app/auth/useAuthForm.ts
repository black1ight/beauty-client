import { PROVIDER_URL } from "@/config/url.config"
import { AuthService } from "@/services/auth/auth.service"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { SubmitHandler, useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { AuthType, IAuthForm } from "../shared/auth.interface"

export function useAuthForm(authType: AuthType) {
  const router = useRouter()

  const queryClient = useQueryClient()

  const form = useForm<IAuthForm>({
    mode: "onChange",
  })

  const { mutate, isPending } = useMutation({
    mutationKey: ["auth"],
    mutationFn: (data: IAuthForm) => AuthService.main(authType, data),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["get-profile"] })
      form.reset()
      toast.success("Авторизація успішна")
      router.replace(PROVIDER_URL.dashboard())
    },
    onError(error) {
      if (error.message) {
        toast.error(error.message)
      } else {
        toast.error("Помилка при авторизації")
      }
    },
  })

  const onSubmit: SubmitHandler<IAuthForm> = (data) => {
    mutate(data)
  }

  return { onSubmit, form, isPending }
}
