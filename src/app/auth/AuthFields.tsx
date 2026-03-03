import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form-elements/Form"
import { Input } from "@/components/ui/form-elements/Input"
import { UseFormReturn } from "react-hook-form"
import { AuthType, IAuthForm } from "../shared/auth.interface"
import { Role } from "../shared/user.interface"
import { validEmail } from "./valid-email"

interface AuthFieldsProps {
  form: UseFormReturn<IAuthForm, any, IAuthForm>
  isPending: boolean
  type?: AuthType
  userType: Role
}

export function AuthFields({
  form,
  isPending,
  type,
  userType,
}: AuthFieldsProps) {
  const isReg = type === "register" ? true : false
  return (
    <>
      <FormField
        control={form.control}
        name="email"
        rules={{
          required: "Поле обов'язкове",
          pattern: {
            value: validEmail,
            message: "Некоректна адреса",
          },
        }}
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input
                {...field}
                value={field.value || ""}
                placeholder="Email"
                type="email"
                disabled={isPending}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="password"
        rules={{
          required: "Поле обов'язкове",
          minLength: {
            message: "Мінімум 6 символів",
            value: 6,
          },
        }}
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input
                {...field}
                value={field.value || ""}
                placeholder="Password"
                type="password"
                disabled={isPending}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      {isReg && (
        <FormField
          control={form.control}
          name="phone"
          rules={{
            required: "Поле обов'язкове",
            minLength: {
              message: "9 символів після +380",
              value: 13,
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || "+380"}
                  placeholder="Phone"
                  type="tel"
                  disabled={isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
      {isReg && (
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  placeholder="Name"
                  type="text"
                  disabled={isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      {/* {isReg && userType === Role.PROVIDER && (
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  placeholder="Description"
                  type="text"
                  disabled={isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}
      {isReg && userType === Role.PROVIDER && (
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  value={field.value || ""}
                  placeholder="Location"
                  type="text"
                  disabled={isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )} */}
    </>
  )
}
