"use client"

import { useState } from "react"
import Link from "next/link"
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

// Mock data for the provider
const providerData = {
  id: 1,
  name: "QuickFix Repairs",
  category: "Repair Service",
  rating: 4.9,
  reviews: 127,
  price: 45,
  image: "/placeholder.svg?height=400&width=400&text=QuickFix",
  location: "Downtown",
  available: true,
  description:
    "Professional appliance and electronics repair service with over 10 years of experience. We specialize in quick, reliable repairs for all major brands.",
  services: ["Appliance Repair", "Electronics Repair", "HVAC Maintenance", "Plumbing Fixes", "Electrical Work"],
  experience: "10+ years",
  responseTime: "Within 2 hours",
  completionRate: "98%",
  gallery: [
    "/placeholder.svg?height=200&width=200&text=Work1",
    "/placeholder.svg?height=200&width=200&text=Work2",
    "/placeholder.svg?height=200&width=200&text=Work3",
    "/placeholder.svg?height=200&width=200&text=Work4",
  ],
}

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

export default function ProviderProfilePage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [message, setMessage] = useState("")

  const handleBooking = () => {
    // Handle booking logic here
    console.log("Booking:", { selectedDate, selectedTime, selectedService, message })
  }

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
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
            </nav>
            <div className="flex items-center space-x-2">
              <Button variant="outline" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Sign Up</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Provider Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Button variant="outline" asChild className="mb-4 bg-transparent">
                <Link href="/services">← Back to Services</Link>
              </Button>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <img
                    src={providerData.image || "/placeholder.svg"}
                    alt={providerData.name}
                    className="w-48 h-48 object-cover rounded-lg"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold mb-2">{providerData.name}</h1>
                      <Badge variant="secondary" className="mb-2">
                        {providerData.category}
                      </Badge>
                      {providerData.available ? (
                        <Badge className="bg-green-500 ml-2">Available Now</Badge>
                      ) : (
                        <Badge variant="secondary" className="ml-2">
                          Busy
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">${providerData.price}/hour</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-semibold">{providerData.rating}</span>
                      <span className="text-muted-foreground ml-1">({providerData.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{providerData.location}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{providerData.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-primary mr-2" />
                      <div>
                        <div className="font-medium">Response Time</div>
                        <div className="text-sm text-muted-foreground">{providerData.responseTime}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-5 w-5 text-primary mr-2" />
                      <div>
                        <div className="font-medium">Experience</div>
                        <div className="text-sm text-muted-foreground">{providerData.experience}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Shield className="h-5 w-5 text-primary mr-2" />
                      <div>
                        <div className="font-medium">Completion Rate</div>
                        <div className="text-sm text-muted-foreground">{providerData.completionRate}</div>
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
                    <CardDescription>Professional services provided by {providerData.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {providerData.services.map((service, index) => (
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
                      {providerData.gallery.map((image, index) => (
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
                      {providerData.reviews} reviews with {providerData.rating} average rating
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
                      {providerData.services.map((service) => (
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
                    <span>${providerData.price}/hour</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Duration:</span>
                    <span>2 hours</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${providerData.price * 2}</span>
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
