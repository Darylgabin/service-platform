import type React from "react"
import { Link } from "react-router-dom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin } from "lucide-react"

interface ServiceCardProps {
  service: {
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
  }
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-video relative">
        <img src={service.image || "/placeholder.svg"} alt={service.name} className="w-full h-full object-cover" />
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
          <Link to={`/provider/${service.id}`}>View Profile & Book</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

export default ServiceCard
