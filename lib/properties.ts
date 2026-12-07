export type Property = {
  id: number
  title: string
  price: number
  location: string
  beds: number
  baths: number
  sqft: number
  type: string
  description: string
  image: string
  tourUrl: string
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
    type: 'Apartment',
    description:
      'A sleek, light-filled apartment in the heart of the city. Floor-to-ceiling windows frame skyline views, while an open-plan kitchen and living area make it perfect for entertaining. Steps away from restaurants, shops, and transit.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
    tourUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 2,
    title: 'Luxury Beach House',
    price: 1250000,
    location: 'Coastal Area',
    beds: 4,
    baths: 3,
    sqft: 2800,
    type: 'House',
    description:
      'Wake up to ocean views in this stunning beachfront home. Featuring a spacious open living area, a gourmet kitchen, and a wraparound deck overlooking the water. Private beach access makes every day feel like a vacation.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
    tourUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 3,
    title: 'Suburban Family Home',
    price: 550000,
    location: 'Pleasant Valley',
    beds: 3,
    baths: 2,
    sqft: 1800,
    type: 'House',
    description:
      'A warm and welcoming family home on a quiet, tree-lined street. This property offers a generous backyard, a two-car garage, and comfortable living spaces throughout. Close to top-rated schools and parks.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80',
    tourUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
]

export function getPropertyById(id: string | string[]) {
  const key = Array.isArray(id) ? id[0] : id
  return properties.find((p) => String(p.id) === key)
}
