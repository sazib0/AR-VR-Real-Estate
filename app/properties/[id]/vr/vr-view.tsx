"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, Maximize2, VolumeX, Volume2, Eye, Search } from 'lucide-react'
import type { Property } from '@/lib/properties'
import { useSearch } from '@/components/search-context'

export default function VRViewClient({ property }: { property: Property }) {
  const router = useRouter()
  const { setOpen: setSearchOpen } = useSearch()
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex justify-between items-center">
        <Button variant="ghost" onClick={() => router.push(`/properties/${property.id}`)}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Details
        </Button>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearchOpen(true)}
            aria-label="Search properties"
          >
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setIsMuted(!isMuted)}>
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="aspect-video">
          <iframe
            src={`${property.tourUrl}${isMuted ? '?mute=1' : ''}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      </Card>

      <div className="mt-6 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">{property.title}</h1>
          <p className="text-muted-foreground">{property.location}</p>
        </div>
        <Button variant="secondary" onClick={() => router.push(`/properties/${property.id}`)}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </Button>
      </div>
    </div>
  )
}
