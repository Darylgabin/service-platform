import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, Star, Truck, Car, GraduationCap, Users, Sparkles, Wrench } from "lucide-react"

const serviceCategories = [
  {
    id: "delivery",
    name: "Delivery Service",
    icon: Truck,
    description: "Fast and reliable delivery services",
    providers: 156,
    avgRating: 4.8,
  },
  {
    id: "transportation",
    name: "Transportation",
    icon: Car,
    description: "Safe and comfortable rides",
    providers: 89,
    avgRating: 4.7,
  },
  {
    id: "training",
    name: "Training Service",
    icon: GraduationCap,
    description: "Professional skill development",
    providers: 234,
    avgRating: 4.9,
  },
  {
    id: "consulting",
    name: "Consulting",
    icon: Users,
    description: "Expert business consultation",
    providers: 67,
    avgRating: 4.6,
  },
  {
    id: "cleaning",
    name: "Cleaning Service",
    icon: Sparkles,
    description: "Professional cleaning solutions",
    providers: 198,
    avgRating: 4.8,
  },
  {
    id: "repair",
    name: "Repair Service",
    icon: Wrench,
    description: "Quick and reliable repairs",
    providers: 145,
    avgRating: 4.7,
  },
]

const featuredProviders = [
  {
    id: 1,
    name: "QuickFix Repairs",
    category: "Repair Service",
    rating: 4.9,
    reviews: 127,
    price: "$45/hour",
    image: "/placeholder.svg?height=200&width=200&text=QuickFix",
    location: "Downtown",
    available: true,
  },
  {
    id: 2,
    name: "CleanPro Services",
    category: "Cleaning Service",
    rating: 4.8,
    reviews: 89,
    price: "$35/hour",
    image: "/placeholder.svg?height=200&width=200&text=CleanPro",
    location: "Midtown",
    available: true,
  },
  {
    id: 3,
    name: "TechTraining Hub",
    category: "Training Service",
    rating: 4.9,
    reviews: 156,
    price: "$60/hour",
    image: "/placeholder.svg?height=200&width=200&text=TechTraining",
    location: "Tech District",
    available: false,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-primary">ServiceHub</h1>
            </div>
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

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Find & Book Services
            <br />
            <span className="text-primary">Near You</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with trusted service providers for delivery, transportation, training, consulting, cleaning, and
            repair services.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="What service do you need?" className="pl-10 h-12" />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Enter your location" className="pl-10 h-12" />
              </div>
              <Button size="lg" className="h-12 px-8">
                Search Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Popular Service Categories</h3>
            <p className="text-muted-foreground">Choose from our wide range of professional services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                        <CardDescription>{category.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{category.avgRating}</span>
                      </div>
                      <Badge variant="secondary">{category.providers} providers</Badge>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Providers */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Featured Service Providers</h3>
            <p className="text-muted-foreground">Top-rated professionals ready to help you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProviders.map((provider) => (
              <Card key={provider.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative">
                  <img
                    src={provider.image || "/placeholder.svg"}
                    alt={provider.name}
                    className="w-full h-full object-cover"
                  />
                  {provider.available ? (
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
                      <CardTitle className="text-lg">{provider.name}</CardTitle>
                      <CardDescription>{provider.category}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-primary">{provider.price}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{provider.rating}</span>
                      <span className="text-muted-foreground">({provider.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm">{provider.location}</span>
                    </div>
                  </div>
                  <Button className="w-full" asChild>
                    <Link href={`/provider/${provider.id}`}>View Profile & Book</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">How It Works</h3>
            <p className="text-muted-foreground">Get the service you need in just a few simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-2">1. Search & Browse</h4>
              <p className="text-muted-foreground">
                Find the perfect service provider based on your needs, location, and budget.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-2">2. Book & Schedule</h4>
              <p className="text-muted-foreground">
                Choose your preferred date and time, then book the service instantly online.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-2">3. Enjoy & Rate</h4>
              <p className="text-muted-foreground">
                Get your service completed professionally, then rate your experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h5 className="font-semibold mb-4">ServiceHub</h5>
              <p className="text-muted-foreground text-sm">
                Your trusted platform for finding and booking professional services.
              </p>
            </div>
            <div>
              <h6 className="font-semibold mb-4">For Customers</h6>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/services">Browse Services</Link>
                </li>
                <li>
                  <Link href="/how-it-works">How It Works</Link>
                </li>
                <li>
                  <Link href="/support">Customer Support</Link>
                </li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4">For Providers</h6>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/become-provider">Become a Provider</Link>
                </li>
                <li>
                  <Link href="/provider-dashboard">Provider Dashboard</Link>
                </li>
                <li>
                  <Link href="/provider-support">Provider Support</Link>
                </li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Company</h6>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms">Terms of Service</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; 2024 ServiceHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
