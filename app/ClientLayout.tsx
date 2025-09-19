"use client"

import { AppSidebar } from "@/components/app-sidebar"
import LoginPage from "./login/page"
import { usePathname } from "next/navigation"
import { Suspense } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Analytics } from "@vercel/analytics/next"

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Show login page without sidebar
  const isLoginPage = pathname === "/login" || pathname === "/signup"

  return (
    <SidebarProvider>
      <Suspense fallback={<div>Loading...</div>}>
        {isLoginPage ? (
          <LoginPage />
        ) : (
          <AppSidebar>{children}</AppSidebar>
        )}
      </Suspense>
      <Analytics />
    </SidebarProvider>
  )
}
