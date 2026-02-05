import { useParams, Link } from 'react-router-dom'
import { Star, MapPin, ArrowLeft } from 'lucide-react'
import { getVendorById, getListingsByVendor } from '../data/seedData'
import ProductGrid from '../components/products/ProductGrid'

export default function VendorStorefront() {
  const { id } = useParams()
  const vendor = getVendorById(id)
  const products = vendor ? getListingsByVendor(id) : []

  if (!vendor) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Vendor Not Found</h1>
        <p className="text-gray-600 mb-8">The vendor you're looking for doesn't exist.</p>
        <Link
          to="/browse"
          className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Back to Browse
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Vendor banner */}
      <div
        className="h-48 md:h-64 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${vendor.bannerURL})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Vendor info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            {/* Logo */}
            <img
              src={vendor.logoURL}
              alt={vendor.businessName}
              className="w-24 h-24 rounded-full border-4 border-white shadow-md"
            />

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {vendor.businessName}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-gray-900">{vendor.rating}</span>
                  <span className="text-gray-500">({vendor.reviewCount} reviews)</span>
                </div>

                <div className="flex items-center gap-1 text-gray-500">
                  <MapPin className="h-5 w-5" />
                  <span>{vendor.location}</span>
                </div>
              </div>

              <p className="mt-4 text-gray-600 max-w-2xl">{vendor.bio}</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                Follow
              </button>
              <button className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Contact
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Products section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Products ({products.length})
          </h2>
        </div>

        <ProductGrid products={products} />
      </div>
    </div>
  )
}
