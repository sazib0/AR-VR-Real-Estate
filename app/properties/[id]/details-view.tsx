"use client"

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  ArrowLeft,
  Headphones,
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  Home,
} from 'lucide-react'
import { properties, type Property } from '@/lib/properties'
import { useSearch } from '@/components/search-context'

export default function PropertyDetailsView({ property }: { property: Property }) {
  const router = useRouter()
  const { setOpen: setSearchOpen } = useSearch()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" onClick={() => router.push('/properties')} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Properties
      </Button>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-lg overflow-hidden border">
            <img
              src={property.image}
              alt={property.title}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary" className="gap-1">
                <Home className="h-3 w-3" />
                {property.type}
              </Badge>
              <h1 className="text-3xl font-bold">{property.title}</h1>
            </div>
            <p className="mt-2 flex items-center gap-1 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {property.location}
            </p>

            <div className="mt-4 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <BedDouble className="h-4 w-4" /> {property.beds} bedrooms
              </span>
              <span className="flex items-center gap-1.5">
                <Bath className="h-4 w-4" /> {property.baths} bathrooms
              </span>
              <span className="flex items-center gap-1.5">
                <Ruler className="h-4 w-4" /> {property.sqft.toLocaleString()} sqft
              </span>
            </div>

            <Separator className="my-6" />

            <h2 className="text-xl font-semibold mb-3">About this property</h2>
            <p className="text-muted-foreground leading-relaxed">{property.description}</p>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="lg:sticky lg:top-24">
            <CardContent className="p-6">
              <p className="text-3xl font-bold">${property.price.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground mb-6">Estimated price</p>
              <Button
                size="lg"
                className="w-full"
                onClick={() => router.push(`/properties/${property.id}/vr`)}
              >
                <Headphones className="mr-2 h-5 w-5" />
                View in VR
              </Button>
              <p className="mt-3 text-xs text-center text-muted-foreground">
                Take an immersive virtual tour of this property
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
