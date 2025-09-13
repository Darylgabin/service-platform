"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Search, MapPin, Star, SlidersHorizontal } from "lucide-react"

const allServices = [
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
    description: "Professional appliance and electronics repair service",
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
    description: "Residential and commercial cleaning solutions",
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
    description: "Professional development and technical training",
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
    description: "Same-day delivery for packages and documents",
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
    description: "Premium transportation and ride services",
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
    description: "Strategic business consulting and advisory services",
  },
]

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 100])
  const [sortBy, setSortBy] = useState("rating")

  const filteredServices = allServices
    .filter((service) => {
      const matchesSearch =
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || service.category === selectedCategory
      const matchesPrice = service.price >= priceRange[0] && service.price <= priceRange[1]
      return matchesSearch && matchesCategory && matchesPrice
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "reviews":
          return b.reviews - a.reviews
        default:
          return 0
      }
    })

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
              <Link href="/services" className="text-foreground font-medium">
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Browse Services</h1>
          <p className="text-muted-foreground">Find the perfect service provider for your needs</p>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <SlidersHorizontal className="h-5 w-5 mr-2" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search services..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Delivery Service">Delivery Service</SelectItem>
                      <SelectItem value="Transportation">Transportation</SelectItem>
                      <SelectItem value="Training Service">Training Service</SelectItem>
                      <SelectItem value="Consulting">Consulting</SelectItem>
                      <SelectItem value="Cleaning Service">Cleaning Service</SelectItem>
                      <SelectItem value="Repair Service">Repair Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}/hour
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={100}
                    min={0}
                    step={5}
                    className="mt-2"
                  />
                </div>

                {/* Sort By */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="reviews">Most Reviews</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Services Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">Showing {filteredServices.length} services</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredServices.map((service) => (
                <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video relative">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                    {service.available ? (
                      <Badge className="absolute top-2 right-2 bg-green-500">Available Now</Badge>
                    ) : (
                      <Badge variant="secondary" className="absolute top-2 right-2">
                        Busy
                      </Badge>
                    )}
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <CardDescription>{service.category}</CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-primary">${service.price}/hour</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{service.rating}</span>
                        <span className="text-muted-foreground">({service.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span className="text-sm">{service.location}</span>
                      </div>
                    </div>
                    <Button className="w-full" asChild>
                      <Link href={`/provider/${service.id}`}>View Profile & Book</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredServices.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No services found matching your criteria.</p>
                <Button
                  variant="outline"
                  className="mt-4 bg-transparent"
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedCategory("all")
                    setPriceRange([0, 100])
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
