"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Calendar,
  Clock,
  DollarSign,
  Star,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
  MessageSquare,
  Settings,
} from "lucide-react"

const userBookings = [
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

const providerOrders = [
  {
    id: 1,
    customer: "Sarah Johnson",
    service: "Appliance Repair",
    date: "2024-01-15",
    time: "2:00 PM",
    status: "confirmed",
    price: 90,
    location: "Downtown",
  },
  {
    id: 2,
    customer: "Mike Chen",
    service: "Electronics Repair",
    date: "2024-01-16",
    time: "11:00 AM",
    status: "pending",
    price: 75,
    location: "Midtown",
  },
  {
    id: 3,
    customer: "Emily Davis",
    service: "HVAC Maintenance",
    date: "2024-01-14",
    time: "3:00 PM",
    status: "completed",
    price: 150,
    location: "Uptown",
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "confirmed":
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case "pending":
      return <AlertCircle className="h-4 w-4 text-yellow-500" />
    case "completed":
      return <CheckCircle className="h-4 w-4 text-blue-500" />
    case "cancelled":
      return <XCircle className="h-4 w-4 text-red-500" />
    default:
      return <Clock className="h-4 w-4 text-gray-500" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-800"
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    case "completed":
      return "bg-blue-100 text-blue-800"
    case "cancelled":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function DashboardPage() {
  const [userType, setUserType] = useState<"customer" | "provider">("customer")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary">
              ServiceHub
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/services" className="text-muted-foreground hover:text-foreground">
                Browse Services
              </Link>
              <Link href="/become-provider" className="text-muted-foreground hover:text-foreground">
                Become a Provider
              </Link>
              <Link href="/dashboard" className="text-foreground font-medium">
                Dashboard
              </Link>
            </nav>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
              <Avatar>
                <AvatarImage src="/placeholder.svg?height=32&width=32&text=U" alt="User" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
          <div className="flex space-x-2">
            <Button variant={userType === "customer" ? "default" : "outline"} onClick={() => setUserType("customer")}>
              Customer View
            </Button>
            <Button variant={userType === "provider" ? "default" : "outline"} onClick={() => setUserType("provider")}>
              Provider View
            </Button>
          </div>
        </div>

        {userType === "customer" ? (
          <div className="space-y-8">
            {/* Customer Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">+2 from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$1,240</div>
                  <p className="text-xs text-muted-foreground">+$180 from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Favorite Services</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5</div>
                  <p className="text-xs text-muted-foreground">Cleaning & Repair</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">Services to review</p>
                </CardContent>
              </Card>
            </div>

            {/* Customer Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>My Bookings</CardTitle>
                <CardDescription>Track your service appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <img
                        src={booking.image || "/placeholder.svg"}
                        alt={booking.provider}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold">{booking.provider}</h4>
                            <p className="text-sm text-muted-foreground">{booking.service}</p>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>
                            {getStatusIcon(booking.status)}
                            <span className="ml-1 capitalize">{booking.status}</span>
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {booking.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {booking.time}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />${booking.price}
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {booking.status === "completed" && (
                          <Button size="sm" variant="outline">
                            Leave Review
                          </Button>
                        )}
                        {booking.status === "confirmed" && (
                          <Button size="sm" variant="outline">
                            Reschedule
                          </Button>
                        )}
                        <Button size="sm">View Details</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Provider Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28</div>
                  <p className="text-xs text-muted-foreground">+4 from last week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$2,840</div>
                  <p className="text-xs text-muted-foreground">+$420 from last week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.9</div>
                  <p className="text-xs text-muted-foreground">127 reviews</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">98%</div>
                  <Progress value={98} className="mt-2" />
                </CardContent>
              </Card>
            </div>

            {/* Provider Orders */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Manage your service requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {providerOrders.map((order) => (
                    <div key={order.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <Avatar>
                        <AvatarImage
                          src={`/placeholder.svg?height=40&width=40&text=${order.customer
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}`}
                        />
                        <AvatarFallback>
                          {order.customer
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold">{order.customer}</h4>
                            <p className="text-sm text-muted-foreground">{order.service}</p>
                          </div>
                          <Badge className={getStatusColor(order.status)}>
                            {getStatusIcon(order.status)}
                            <span className="ml-1 capitalize">{order.status}</span>
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {order.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {order.time}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {order.location}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />${order.price}
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {order.status === "pending" && (
                          <>
                            <Button size="sm" variant="outline">
                              Decline
                            </Button>
                            <Button size="sm">Accept</Button>
                          </>
                        )}
                        {order.status === "confirmed" && <Button size="sm">Mark Complete</Button>}
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Provider Schedule */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>Your appointments for today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                    <div className="text-sm font-medium">10:00 AM</div>
                    <div className="flex-1">
                      <div className="font-medium">Sarah Johnson - Appliance Repair</div>
                      <div className="text-sm text-muted-foreground">Downtown • $90</div>
                    </div>
                    <Badge>Confirmed</Badge>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                    <div className="text-sm font-medium">2:00 PM</div>
                    <div className="flex-1">
                      <div className="font-medium">Mike Chen - Electronics Repair</div>
                      <div className="text-sm text-muted-foreground">Midtown • $75</div>
                    </div>
                    <Badge variant="secondary">Pending</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
