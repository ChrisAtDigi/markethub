import { useState } from 'react'
import {
  Search,
  Filter,
  Star,
  ExternalLink,
  CheckCircle,
  XCircle,
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { vendors, formatPrice } from '../../data/seedData'

const allVendors = [
  ...vendors.map(v => ({
    ...v,
    products: Math.floor(Math.random() * 50) + 10,
    totalSales: Math.floor(Math.random() * 100000) + 10000,
    status: 'approved',
    joined: '2024-01-' + String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')
  })),
  {
    id: 'vendor-4',
    businessName: 'Artisan Jewelry',
    bio: 'Handcrafted jewelry using sustainable materials.',
    logoURL: 'https://api.dicebear.com/7.x/initials/svg?seed=AJ',
    rating: 0,
    reviewCount: 0,
    location: 'Pretoria',
    products: 0,
    totalSales: 0,
    status: 'pending',
    joined: '2024-02-03'
  },
  {
    id: 'vendor-5',
    businessName: 'Urban Threads',
    bio: 'Streetwear and urban fashion for the modern generation.',
    logoURL: 'https://api.dicebear.com/7.x/initials/svg?seed=UT',
    rating: 4.2,
    reviewCount: 34,
    location: 'Johannesburg',
    products: 28,
    totalSales: 45600,
    status: 'approved',
    joined: '2023-11-15'
  },
  {
    id: 'vendor-6',
    businessName: 'Fresh Farms',
    bio: 'Organic produce delivered fresh from local farms.',
    logoURL: 'https://api.dicebear.com/7.x/initials/svg?seed=FF',
    rating: 0,
    reviewCount: 0,
    location: 'Stellenbosch',
    products: 0,
    totalSales: 0,
    status: 'rejected',
    joined: '2024-01-28'
  }
]

const statusColors = {
  approved: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  rejected: 'bg-red-100 text-red-800',
  suspended: 'bg-gray-100 text-gray-800'
}

export default function AdminVendors() {
  const [selectedVendors, setSelectedVendors] = useState([])
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredVendors = filterStatus === 'all'
    ? allVendors
    : allVendors.filter(v => v.status === filterStatus)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vendors</h1>
          <p className="text-gray-600">Manage marketplace vendors and applications</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total Vendors</p>
          <p className="text-2xl font-bold text-gray-900">{allVendors.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Approved</p>
          <p className="text-2xl font-bold text-green-600">
            {allVendors.filter(v => v.status === 'approved').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Pending Review</p>
          <p className="text-2xl font-bold text-yellow-600">
            {allVendors.filter(v => v.status === 'pending').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total Sales</p>
          <p className="text-2xl font-bold text-gray-900">
            {formatPrice(allVendors.reduce((sum, v) => sum + v.totalSales, 0))}
          </p>
        </div>
      </div>

      {/* Pending Applications Alert */}
      {allVendors.filter(v => v.status === 'pending').length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <span className="text-yellow-600 font-bold">
                {allVendors.filter(v => v.status === 'pending').length}
              </span>
            </div>
            <div>
              <p className="font-medium text-yellow-800">Pending vendor applications</p>
              <p className="text-sm text-yellow-600">Review and approve new vendors</p>
            </div>
          </div>
          <button
            onClick={() => setFilterStatus('pending')}
            className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
          >
            Review Now
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm mb-6">
        <div className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search vendors..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
            >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              More
            </button>
          </div>
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map((vendor) => (
          <div key={vendor.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-500 relative">
              <span className={`absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded-full ${statusColors[vendor.status]}`}>
                {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
              </span>
            </div>
            <div className="p-4 -mt-10 relative">
              <img
                src={vendor.logoURL}
                alt={vendor.businessName}
                className="w-16 h-16 rounded-full border-4 border-white bg-white"
              />
              <h3 className="font-bold text-gray-900 mt-2">{vendor.businessName}</h3>
              <p className="text-sm text-gray-500">{vendor.location}</p>

              {vendor.rating > 0 && (
                <div className="flex items-center gap-1 mt-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{vendor.rating}</span>
                  <span className="text-gray-400 text-sm">({vendor.reviewCount})</span>
                </div>
              )}

              <p className="text-sm text-gray-600 mt-2 line-clamp-2">{vendor.bio}</p>

              <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t">
                <div>
                  <p className="text-lg font-bold text-gray-900">{vendor.products}</p>
                  <p className="text-xs text-gray-500">Products</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">{formatPrice(vendor.totalSales)}</p>
                  <p className="text-xs text-gray-500">Total Sales</p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                {vendor.status === 'pending' ? (
                  <>
                    <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                      <CheckCircle className="h-4 w-4" />
                      Approve
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                      <XCircle className="h-4 w-4" />
                      Reject
                    </button>
                  </>
                ) : (
                  <>
                    <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <ExternalLink className="h-4 w-4" />
                      View Store
                    </button>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
