"use client"

import DashboardLayout from "@/components/layouts/provider-layout/DashboardLayout"
import { PropsWithChildren } from "react"
import { Header } from "./components/header/Header"
import { Sidebar } from "./components/sidebar/Sidebar"
import { DashboardProvider } from "./ProviderContext"

export default function Layout({ children }: PropsWithChildren) {
  return (
    <DashboardProvider>
      <DashboardLayout>
        <Sidebar />
        <div className="col-span-5">
          <Header />
          <div className="flex flex-col h-[calc(100vh-48px)] overflow-y-auto">
            {children}
          </div>
        </div>
      </DashboardLayout>
    </DashboardProvider>
  )
}
