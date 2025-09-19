"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: "admin" | "teacher" | "student" | "parent"
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Mock authentication check - in real app, this would check JWT token or session
    const checkAuth = () => {
      const mockUser = {
        isAuthenticated: true,
        role: "admin", // This would come from actual auth state
      }

      if (!mockUser.isAuthenticated) {
        router.push("/login")
        return
      }

      if (requiredRole && mockUser.role !== requiredRole) {
        router.push("/unauthorized")
        return
      }

      setIsAuthenticated(mockUser.isAuthenticated)
      setUserRole(mockUser.role)
      setIsLoading(false)
    }

    checkAuth()
  }, [requiredRole, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return <>{children}</>
}
