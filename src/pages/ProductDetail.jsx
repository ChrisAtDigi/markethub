import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, Truck, Shield, ArrowLeft } from 'lucide-react'
import { getListingById, getVendorById, getListingsByVendor, formatPrice } from '../data/seedData'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/products/ProductCard'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { id } = useParams()
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const product = getListingById(id)
  const vendor = product ? getVendorById(product.vendorId) : null
  const relatedProducts = product
    ? getListingsByVendor(product.vendorId).filter(p => p.id !== product.id).slice(0, 4)
    : []

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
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

  const handleAddToCart = () => {
    addItem(product.id, quantity)
    toast.success(`Added ${quantity} item${quantity > 1 ? 's' : ''} to cart!`)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <span>/</span>
        <Link to="/browse" className="hover:text-indigo-600">Browse</Link>
        <span>/</span>
        <span className="text-gray-900">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image gallery */}
        <div>
          <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index
                      ? 'border-indigo-600'
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div>
          {/* Vendor */}
          <Link
            to={`/vendor/${vendor?.id}`}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            {product.vendorName}
          </Link>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mt-2">{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="font-medium text-gray-900">{product.rating}</span>
            <span className="text-gray-500">({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <p className="text-3xl font-bold text-indigo-600 mt-6">
            {formatPrice(product.price)}
          </p>

          {/* Description */}
          <p className="text-gray-600 mt-6 leading-relaxed">
            {product.description}
          </p>

          {/* Stock status */}
          <p className="mt-4 text-sm">
            {product.inventory > 10 ? (
              <span className="text-green-600">In Stock</span>
            ) : product.inventory > 0 ? (
              <span className="text-orange-600">Only {product.inventory} left!</span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </p>

          {/* Quantity and Add to Cart */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            {/* Quantity selector */}
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-100 transition-colors"
              >
                <Minus className="h-5 w-5" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.inventory, quantity + 1))}
                className="p-3 hover:bg-gray-100 transition-colors"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>

            {/* Add to cart button */}
            <button
              onClick={handleAddToCart}
              disabled={product.inventory === 0}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </button>

            {/* Wishlist button */}
            <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              <Heart className="h-5 w-5" />
            </button>

            {/* Share button */}
            <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-8 pt-8 border-t grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Truck className="h-6 w-6 text-indigo-600" />
              <div>
                <p className="font-medium text-gray-900">Free Shipping</p>
                <p className="text-sm text-gray-500">On orders over R500</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-indigo-600" />
              <div>
                <p className="font-medium text-gray-900">Secure Payment</p>
                <p className="text-sm text-gray-500">SSL encrypted</p>
              </div>
            </div>
          </div>

          {/* Vendor card */}
          {vendor && (
            <Link
              to={`/vendor/${vendor.id}`}
              className="mt-8 p-4 bg-gray-50 rounded-xl flex items-center gap-4 hover:bg-gray-100 transition-colors"
            >
              <img
                src={vendor.logoURL}
                alt={vendor.businessName}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{vendor.businessName}</p>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{vendor.rating}</span>
                  <span>({vendor.reviewCount} reviews)</span>
                </div>
              </div>
              <span className="text-indigo-600 text-sm font-medium">View Store →</span>
            </Link>
          )}
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            More from {product.vendorName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
