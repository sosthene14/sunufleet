"use client"

import { ThemeProvider } from "next-themes"
import { DataProvider } from "@/lib/data-context"
import { AppSidebar } from "./app-sidebar"
import { Toaster } from "@/components/ui/sonner"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <DataProvider>
        <AppSidebar>{children}</AppSidebar>
        <Toaster />
      </DataProvider>
    </ThemeProvider>
  )
}
