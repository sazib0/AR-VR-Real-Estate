"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { Heart, Clock, User, LogOut, Search, BedDouble, Bath, Ruler } from 'lucide-react'
import { properties } from '@/components/search-dialog'
import { useSearch } from '@/components/search-context'

const savedProperties = [properties[1]]

const recentlyViewed = [properties[0], properties[2]]

export default function Account() {
  const router = useRouter()
  const { toast } = useToast()
  const { setOpen: setSearchOpen } = useSearch()
  const [name, setName] = useState('John Doe')
  const [email, setEmail] = useState('john.doe@example.com')

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: 'Profile updated',
      description: 'Your account details have been saved.',
    })
  }

  const handleSignOut = () => {
    toast({ title: 'Signed out', description: 'You have been signed out.' })
    router.push('/')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile settings */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <Button type="submit" className="w-full">Save Changes</Button>
              <Button type="button" variant="outline" className="w-full" onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {/* Saved properties */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Saved Properties
              </CardTitle>
            </CardHeader>
            <CardContent>
              {savedProperties.length === 0 ? (
                <div className="text-center py-6 text-muted-foreground">
                  <p className="mb-4">You have no saved properties yet.</p>
                  <Button onClick={() => setSearchOpen(true)}>
                    <Search className="mr-2 h-4 w-4" />
                    Search Properties
                  </Button>
                </div>
              ) : (
                <ul className="divide-y">
                  {savedProperties.map((p) => (
                    <li key={p.id}>
                      <Link href={`/properties/${p.id}`} className="flex items-center gap-4 py-3 group">
                        <img src={p.image} alt={p.title} className="h-14 w-20 rounded object-cover" />
                        <div className="min-w-0 flex-1">
                          <div className="font-medium group-hover:text-primary transition-colors truncate">{p.title}</div>
                          <div className="text-sm text-muted-foreground">{p.location}</div>
                        </div>
                        <span className="font-semibold">${p.price.toLocaleString()}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Recently viewed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recently Viewed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="divide-y">
                {recentlyViewed.map((p) => (
                  <li key={p.id}>
                    <Link href={`/properties/${p.id}`} className="flex items-center gap-4 py-3 group">
                      <img src={p.image} alt={p.title} className="h-14 w-20 rounded object-cover" />
                      <div className="min-w-0 flex-1">
                        <div className="font-medium group-hover:text-primary transition-colors truncate">{p.title}</div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><BedDouble className="h-3 w-3" /> {p.beds}</span>
                          <span className="flex items-center gap-1"><Bath className="h-3 w-3" /> {p.baths}</span>
                          <span className="flex items-center gap-1"><Ruler className="h-3 w-3" /> {p.sqft.toLocaleString()} sqft</span>
                        </div>
                      </div>
                      <span className="font-semibold">${p.price.toLocaleString()}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
