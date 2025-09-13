"use client"

import type React from "react"
import { createContext, useContext, useState, type ReactNode } from "react"

interface Service {
  id: number
  name: string
  category: string
  rating: number
  reviews: number
  price: number
  image: string
  location: string
  available: boolean
  description: string
  services?: string[]
  experience?: string
  responseTime?: string
  completionRate?: string
}

interface Booking {
  id: number
  provider: string
  service: string
  date: string
  time: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  price: number
  image: string
}

interface ServiceContextType {
  services: Service[]
  bookings: Booking[]
  searchTerm: string
  selectedCategory: string
  priceRange: number[]
  setSearchTerm: (term: string) => void
  setSelectedCategory: (category: string) => void
  setPriceRange: (range: number[]) => void
  addBooking: (booking: Omit<Booking, "id">) => void
  updateBookingStatus: (id: number, status: Booking["status"]) => void
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined)

const mockServices: Service[] = [
  {
    id: 1,
    name: "QuickFix Repairs",
    category: "Repair Service",
    rating: 4.9,
    reviews: 127,
    price: 45,
    image: "/placeholder.svg?height=200&width=200&text=QuickFix",
    location: "Downtown",
    available: true,
    description: "Professional appliance and electronics repair service with over 10 years of experience.",
    services: ["Appliance Repair", "Electronics Repair", "HVAC Maintenance", "Plumbing Fixes", "Electrical Work"],
    experience: "10+ years",
    responseTime: "Within 2 hours",
    completionRate: "98%",
  },
  {
    id: 2,
    name: "CleanPro Services",
    category: "Cleaning Service",
    rating: 4.8,
    reviews: 89,
    price: 35,
    image: "/placeholder.svg?height=200&width=200&text=CleanPro",
    location: "Midtown",
    available: true,
    description: "Residential and commercial cleaning solutions with eco-friendly products.",
    services: ["House Cleaning", "Office Cleaning", "Deep Cleaning", "Move-in/Move-out Cleaning"],
    experience: "8+ years",
    responseTime: "Within 4 hours",
    completionRate: "96%",
  },
  {
    id: 3,
    name: "TechTraining Hub",
    category: "Training Service",
    rating: 4.9,
    reviews: 156,
    price: 60,
    image: "/placeholder.svg?height=200&width=200&text=TechTraining",
    location: "Tech District",
    available: false,
    description: "Professional development and technical training courses for all skill levels.",
    services: ["Web Development", "Mobile App Development", "Data Science", "Digital Marketing"],
    experience: "12+ years",
    responseTime: "Within 1 hour",
    completionRate: "99%",
  },
  {
    id: 4,
    name: "FastDelivery Co",
    category: "Delivery Service",
    rating: 4.7,
    reviews: 203,
    price: 25,
    image: "/placeholder.svg?height=200&width=200&text=FastDelivery",
    location: "Citywide",
    available: true,
    description: "Same-day delivery for packages, documents, and food items across the city.",
    services: ["Package Delivery", "Document Delivery", "Food Delivery", "Express Delivery"],
    experience: "5+ years",
    responseTime: "Within 30 minutes",
    completionRate: "94%",
  },
  {
    id: 5,
    name: "RideComfort",
    category: "Transportation",
    rating: 4.6,
    reviews: 145,
    price: 30,
    image: "/placeholder.svg?height=200&width=200&text=RideComfort",
    location: "Metro Area",
    available: true,
    description: "Premium transportation services with comfortable vehicles and professional drivers.",
    services: ["Airport Transfer", "City Rides", "Long Distance", "Corporate Transportation"],
    experience: "7+ years",
    responseTime: "Within 15 minutes",
    completionRate: "97%",
  },
  {
    id: 6,
    name: "BizConsult Pro",
    category: "Consulting",
    rating: 4.8,
    reviews: 78,
    price: 85,
    image: "/placeholder.svg?height=200&width=200&text=BizConsult",
    location: "Business District",
    available: true,
    description: "Strategic business consulting and advisory services for startups and enterprises.",
    services: ["Business Strategy", "Financial Planning", "Marketing Strategy", "Operations Consulting"],
    experience: "15+ years",
    responseTime: "Within 2 hours",
    completionRate: "100%",
  },
]

const mockBookings: Booking[] = [
  {
    id: 1,
    provider: "QuickFix Repairs",
    service: "Appliance Repair",
    date: "2024-01-15",
    time: "2:00 PM",
    status: "confirmed",
    price: 90,
    image: "/placeholder.svg?height=60&width=60&text=QF",
  },
  {
    id: 2,
    provider: "CleanPro Services",
    service: "House Cleaning",
    date: "2024-01-18",
    time: "10:00 AM",
    status: "pending",
    price: 120,
    image: "/placeholder.svg?height=60&width=60&text=CP",
  },
  {
    id: 3,
    provider: "TechTraining Hub",
    service: "Web Development Course",
    date: "2024-01-12",
    time: "9:00 AM",
    status: "completed",
    price: 180,
    image: "/placeholder.svg?height=60&width=60&text=TT",
  },
]

export const ServiceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [services] = useState<Service[]>(mockServices)
  const [bookings, setBookings] = useState<Booking[]>(mockBookings)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 100])

  const addBooking = (booking: Omit<Booking, "id">) => {
    const newBooking = {
      ...booking,
      id: bookings.length + 1,
    }
    setBookings([...bookings, newBooking])
  }

  const updateBookingStatus = (id: number, status: Booking["status"]) => {
    setBookings(bookings.map((booking) => (booking.id === id ? { ...booking, status } : booking)))
  }

  return (
    <ServiceContext.Provider
      value={{
        services,
        bookings,
        searchTerm,
        selectedCategory,
        priceRange,
        setSearchTerm,
        setSelectedCategory,
        setPriceRange,
        addBooking,
        updateBookingStatus,
      }}
    >
      {children}
    </ServiceContext.Provider>
  )
}

export const useService = () => {
  const context = useContext(ServiceContext)
  if (context === undefined) {
    throw new Error("useService must be used within a ServiceProvider")
  }
  return context
}
