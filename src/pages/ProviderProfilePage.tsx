"use client"

import type React from "react"
import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Header from "../components/Header"
import { useService } from "../contexts/ServiceContext"
import { useAuth } from "../contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Star, MapPin, Clock, Shield, Award, CalendarIcon, MessageSquare } from "lucide-react"

const reviews = [
  {
    id: 1,
    user: "Sarah Johnson",
    avatar: "/placeholder.svg?height=40&width=40&text=SJ",
    rating: 5,
    date: "2 days ago",
    comment: "Excellent service! Fixed my washing machine quickly and professionally. Highly recommended!",
  },
  {
    id: 2,
    user: "Mike Chen",
    avatar: "/placeholder.svg?height=40&width=40&text=MC",
    rating: 5,
    date: "1 week ago",
    comment: "Very knowledgeable and fair pricing. Will definitely use again for future repairs.",
  },
  {
    id: 3,
    user: "Emily Davis",
    avatar: "/placeholder.svg?height=40&width=40&text=ED",
    rating: 4,
    date: "2 weeks ago",
    comment: "Good service overall. Arrived on time and completed the repair efficiently.",
  },
]

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

const ProviderProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { services, addBooking } = useService()
  const { isAuthenticated } = useAuth()

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [message, setMessage] = useState("")

  const provider = services.find((s) => s.id === Number.parseInt(id || "0"))

  if (!provider) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Provider Not Found</h1>
            <Button onClick={() => navigate("/services")}>Back to Services</Button>
          </div>
        </div>
      </div>
    )
  }

  const handleBooking = () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    if (!selectedService || !selectedDate || !selectedTime) {
      alert("Please fill in all booking details")
      return
    }

    const booking = {
      provider: provider.name,
      service: selectedService,
      date: selectedDate.toISOString().split("T")[0],
      time: selectedTime,
      status: "pending" as const,
      price: provider.price * 2, // Assuming 2 hours
      image: provider.image,
    }

    addBooking(booking)
    navigate("/payment")
  }

  const gallery = [
    "/placeholder.svg?height=200&width=200&text=Work1",
    "/placeholder.svg?height=200&width=200&text=Work2",
    "/placeholder.svg?height=200&width=200&text=Work3",
    "/placeholder.svg?height=200&width=200&text=Work4",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Provider Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Button variant="outline" onClick={() => navigate("/services")} className="mb-4 bg-transparent">
                ← Back to Services
              </Button>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <img
                    src={provider.image || "/placeholder.svg"}
                    alt={provider.name}
                    className="w-48 h-48 object-cover rounded-lg"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold mb-2">{provider.name}</h1>
                      <Badge variant="secondary" className="mb-2">
                        {provider.category}
                      </Badge>
                      {provider.available ? (
                        <Badge className="bg-green-500 ml-2">Available Now</Badge>
                      ) : (
                        <Badge variant="secondary" className="ml-2">
                          Busy
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">${provider.price}/hour</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-semibold">{provider.rating}</span>
                      <span className="text-muted-foreground ml-1">({provider.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{provider.location}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{provider.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-primary mr-2" />
                      <div>
                        <div className="font-medium">Response Time</div>
                        <div className="text-sm text-muted-foreground">{provider.responseTime}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-5 w-5 text-primary mr-2" />
                      <div>
                        <div className="font-medium">Experience</div>
                        <div className="text-sm text-muted-foreground">{provider.experience}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 text-primary mr-2" />
                      <div>
                        <div className="font-medium">Completion Rate</div>
                        <div className="text-sm text-muted-foreground">{provider.completionRate}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Tabs defaultValue="services" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="gallery">Gallery</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="services" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Services Offered</CardTitle>
                    <CardDescription>Professional services provided by {provider.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {provider.services?.map((service, index) => (
                        <div key={index} className="flex items-center p-3 border rounded-lg">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                          <span>{service}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="gallery" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Work Gallery</CardTitle>
                    <CardDescription>Previous work and projects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {gallery.map((image, index) => (
                        <img
                          key={index}
                          src={image || "/placeholder.svg"}
                          alt={`Work ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                    <CardDescription>
                      {provider.reviews} reviews with {provider.rating} average rating
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <div key={review.id}>
                          <div className="flex items-start space-x-4">
                            <Avatar>
                              <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.user} />
                              <AvatarFallback>
                                {review.user
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <h4 className="font-semibold">{review.user}</h4>
                                  <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`h-4 w-4 ${
                                          i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                                <span className="text-sm text-muted-foreground">{review.date}</span>
                              </div>
                              <p className="text-muted-foreground">{review.comment}</p>
                            </div>
                          </div>
                          {review.id !== reviews[reviews.length - 1].id && <Separator className="mt-6" />}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  Book Service
                </CardTitle>
                <CardDescription>Schedule your appointment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Service</label>
                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {provider.services?.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Select Date</label>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Select Time</label>
                  <Select value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Additional Message</label>
                  <Textarea
                    placeholder="Describe your requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Service Rate:</span>
                    <span>${provider.price}/hour</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Duration:</span>
                    <span>2 hours</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${provider.price * 2}</span>
                  </div>
                </div>

                <Button
                  className="w-full"
                  onClick={handleBooking}
                  disabled={!selectedService || !selectedDate || !selectedTime}
                >
                  Book Now & Pay
                </Button>

                <Button variant="outline" className="w-full bg-transparent">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message Provider
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProviderProfilePage
