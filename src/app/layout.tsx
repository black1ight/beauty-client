import type { Metadata } from "next"

import { MainPage } from "@/components/MainPage"
import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/seo.constants"
import "./globals.css"
import { Providers } from "./providers"

export const metadata: Metadata = {
  title: {
    absolute: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uk">
      <body className="">
        <Providers>
          <div className="">
            <MainPage>{children}</MainPage>
          </div>
        </Providers>
      </body>
    </html>
  )
}
