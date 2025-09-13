"use client"

import type React from "react"
import { createContext, useContext, useState, type ReactNode } from "react"

interface User {
  id: number
  name: string
  email: string
  type: "customer" | "provider"
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (name: string, email: string, password: string, type: "customer" | "provider") => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock user data
    const mockUser: User = {
      id: 1,
      name: "John Doe",
      email,
      type: "customer",
      avatar: "/placeholder.svg?height=32&width=32&text=JD",
    }

    setUser(mockUser)
  }

  const logout = () => {
    setUser(null)
  }

  const register = async (name: string, email: string, password: string, type: "customer" | "provider") => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newUser: User = {
      id: Date.now(),
      name,
      email,
      type,
      avatar: `/placeholder.svg?height=32&width=32&text=${name
        .split(" ")
        .map((n) => n[0])
        .join("")}`,
    }

    setUser(newUser)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
