"use client"

import { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Headphones, Heart, Share2, Eye, BedDouble, Bath, Ruler } from "lucide-react"
import Link from "next/link"
import { properties } from "@/lib/properties"

export default function Properties() {
  const [priceRange, setPriceRange] = useState([0, 2000000])

  const filteredProperties = properties.filter(
    (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Input placeholder="Search location..." />
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Property type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="house">House</SelectItem>
            <SelectItem value="apartment">Apartment</SelectItem>
            <SelectItem value="condo">Condo</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Bedrooms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1+</SelectItem>
            <SelectItem value="2">2+</SelectItem>
            <SelectItem value="3">3+</SelectItem>
            <SelectItem value="4">4+</SelectItem>
          </SelectContent>
        </Select>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Price Range: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
          </p>
          <Slider
            defaultValue={[0, 2000000]}
            max={2000000}
            step={50000}
            value={priceRange}
            onValueChange={setPriceRange}
          />
        </div>
      </div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <Card key={property.id} className="overflow-hidden flex flex-col">
            <div className="relative h-48">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl">{property.title}</h3>
                  <p className="text-sm text-muted-foreground">{property.location}</p>
                </div>
                <p className="text-lg font-bold">${property.price.toLocaleString()}</p>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex justify-between text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" /> {property.beds} beds</span>
                <span className="flex items-center gap-1"><Bath className="h-4 w-4" /> {property.baths} baths</span>
                <span className="flex items-center gap-1"><Ruler className="h-4 w-4" /> {property.sqft.toLocaleString()} sqft</span>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex gap-2">
                <Link href={`/properties/${property.id}`}>
                  <Button variant="secondary">
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </Button>
                </Link>
                <Link href={`/properties/${property.id}/vr`}>
                  <Button>
                    <Headphones className="mr-2 h-4 w-4" />
                    View in VR
                  </Button>
                </Link>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
      {filteredProperties.length === 0 && (
        <p className="text-center text-muted-foreground py-12">
          No properties match the selected price range.
        </p>
      )}
    </div>
  )
}
