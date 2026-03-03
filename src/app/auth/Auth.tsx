"use client"

import { FC, useState } from "react"

import { Button } from "@/components/ui/Button"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/Radio-group"
import { Form } from "@/components/ui/form-elements/Form"
import { Label } from "@/components/ui/form-elements/Label"
import { AuthType } from "../shared/auth.interface"
import { Role } from "../shared/user.interface"
import { AuthFields } from "./AuthFields"
import { useAuthForm } from "./useAuthForm"

const Auth: FC = () => {
  const [type, setType] = useState<AuthType>("login")

  const { onSubmit, form, isPending } = useAuthForm(type)
  const { setValue, watch } = form
  const roleValue = watch("role")

  return (
    <div className="w-full h-full flex justify-center items-center">
      <Card className="">
        <CardHeader className="text-center">
          <CardTitle>
            {type === "register" ? "Створити аккаунт" : "Увійти в аккаунт"}
          </CardTitle>
          <CardDescription>
            Увійдіть або створіть обліковий запис, щоб не пропустити вигідні
            пропозиції.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {type === "register" && (
            <RadioGroup
              value={roleValue}
              onValueChange={(val) => setValue("role", val as Role)}
              defaultValue="option-one"
              className="flex justify-center text-black/70"
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value={Role.CLIENT} id="option-one" />
                <Label htmlFor="option-one">Клієнт</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem value={Role.PROVIDER} id="option-two" />
                <Label htmlFor="option-two">Майстер</Label>
              </div>
            </RadioGroup>
          )}
          <Form {...form}>
            <form
              className="w-75 space-y-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <AuthFields
                form={form}
                isPending={isPending}
                type={type}
                userType={roleValue}
              />
              <Button className="w-full" disabled={isPending}>
                {type === "register" ? "Створити" : "Увійти"}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="mx-auto">
          <Button
            onClick={() =>
              setType((prev: string) =>
                prev === "register" ? "login" : "register",
              )
            }
            variant={"link"}
          >
            {type === "register"
              ? "Вже маєте аккаунт?"
              : "Ще не маєте аккаунт?"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export default Auth
