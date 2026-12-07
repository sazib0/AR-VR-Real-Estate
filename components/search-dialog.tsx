"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { BedDouble, Bath, Ruler } from 'lucide-react'

type Property = {
  id: number
  title: string
  price: number
  location: string
  beds: number
  baths: number
  sqft: number
  image: string
}

export const properties: Property[] = [
  {
    id: 1,
    title: 'Modern Downtown Apartment',
    price: 750000,
    location: 'Downtown, City Center',
    beds: 2,
    baths: 2,
    sqft: 1200,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
  },
  {
    id: 2,
    title: 'Luxury Beach House',
    price: 1250000,
    location: 'Coastal Area',
    beds: 4,
    baths: 3,
    sqft: 2800,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
  },
  {
    id: 3,
    title: 'Suburban Family Home',
    price: 550000,
    location: 'Pleasant Valley',
    beds: 3,
    baths: 2,
    sqft: 1800,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
  },
]

type SearchDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  const filtered = properties.filter((p) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      String(p.price).includes(q)
    )
  })

  const selectProperty = (id: number) => {
    onOpenChange(false)
    router.push(`/properties/${id}`)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 overflow-hidden sm:max-w-xl">
        <DialogTitle className="sr-only">Search properties</DialogTitle>
        <DialogDescription className="sr-only">
          Search properties by title, location or price
        </DialogDescription>
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search properties, locations, prices..."
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty>No properties found.</CommandEmpty>
            <CommandGroup heading="Properties">
              {filtered.map((property) => (
                <CommandItem
                  key={property.id}
                  value={String(property.id)}
                  onSelect={() => selectProperty(property.id)}
                  className="gap-3 cursor-pointer"
                >
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-10 w-14 rounded object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-medium truncate">{property.title}</div>
                    <div className="text-sm text-muted-foreground truncate">
                      {property.location}
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">
                        ${property.price.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <BedDouble className="h-3 w-3" /> {property.beds}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="h-3 w-3" /> {property.baths}
                      </span>
                      <span className="flex items-center gap-1">
                        <Ruler className="h-3 w-3" /> {property.sqft.toLocaleString()} sqft
                      </span>
                    </div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
