"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Home, Search, Building2, User, Menu, X } from 'lucide-react'
import { ModeToggle } from '@/components/mode-toggle'
import { useSearch } from '@/components/search-context'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { setOpen: setSearchOpen } = useSearch()
  const router = useRouter()

  const openSearch = () => {
    setIsOpen(false)
    setSearchOpen(true)
  }

  return (
    <nav className="border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="ml-2 text-2xl font-bold">VR Estate</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/properties">
              <Button variant="ghost">
                <Home className="mr-2 h-4 w-4" />
                Properties
              </Button>
            </Link>
            <Button
              variant="ghost"
              onClick={openSearch}
              className="text-muted-foreground hover:text-foreground"
            >
              <Search className="mr-2 h-4 w-4" />
              Search
              <kbd className="ml-2 hidden lg:inline-flex h-5 items-center rounded border bg-muted px-1.5 font-mono text-[10px] font-medium">
                Ctrl K
              </kbd>
            </Button>
            <Link href="/account">
              <Button variant="ghost">
                <User className="mr-2 h-4 w-4" />
                Account
              </Button>
            </Link>
            <ModeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/properties">
              <Button variant="ghost" className="w-full justify-start">
                <Home className="mr-2 h-4 w-4" />
                Properties
              </Button>
            </Link>
            <Button
              variant="ghost"
              onClick={openSearch}
              className="w-full justify-start"
            >
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
            <Link href="/account">
              <Button variant="ghost" className="w-full justify-start">
                <User className="mr-2 h-4 w-4" />
                Account
              </Button>
            </Link>
            <div className="px-4">
              <ModeToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}