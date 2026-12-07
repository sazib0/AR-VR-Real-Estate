import { properties } from '@/lib/properties'
import VRViewClient from './vr-view'

export function generateStaticParams() {
  return properties.map((p) => ({ id: String(p.id) }))
}

export default async function VRView({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const property = properties.find((p) => String(p.id) === id)

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Property not found</h1>
      </div>
    )
  }

  return <VRViewClient property={property} />
}
