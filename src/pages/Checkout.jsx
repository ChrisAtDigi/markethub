import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle, ArrowLeft, CreditCard, Truck, Shield } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/seedData'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

export default function Checkout() {
  const navigate = useNavigate()
  const { items, subtotal, formattedSubtotal, clearCart } = useCart()
  const [step, setStep] = useState('shipping') // shipping, payment, confirmation
  const [loading, setLoading] = useState(false)

  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: ''
  })

  const shipping = subtotal > 500 ? 0 : 75
  const total = subtotal + shipping

  // Redirect if cart is empty and not on confirmation
  if (items.length === 0 && step !== 'confirmation') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Add some items before checking out.</p>
        <Link
          to="/browse"
          className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Browse Products
        </Link>
      </div>
    )
  }

  const handleShippingSubmit = (e) => {
    e.preventDefault()
    setStep('payment')
  }

  const handlePayment = async () => {
    setLoading(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Clear cart and show confirmation
    clearCart()
    setStep('confirmation')
    setLoading(false)
  }

  // Confirmation screen
  if (step === 'confirmation') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 mb-2">
          Thank you for your order. This is a demo, so no actual payment was processed.
        </p>
        <p className="text-gray-500 text-sm mb-8">
          Order #MH-{Math.random().toString(36).substring(2, 10).toUpperCase()}
        </p>

        <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
          <h3 className="font-semibold text-gray-900 mb-4">What happens next?</h3>
          <ol className="space-y-3 text-gray-600">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-medium">1</span>
              <span>You would receive an order confirmation email</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-medium">2</span>
              <span>The vendor would prepare your items for shipping</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-medium">3</span>
              <span>You'd receive tracking information once shipped</span>
            </li>
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/browse"
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Progress steps */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
            step === 'shipping' ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-600'
          }`}>
            <Truck className="h-4 w-4" />
          </div>
          <span className={`ml-2 font-medium ${step === 'shipping' ? 'text-indigo-600' : 'text-gray-500'}`}>
            Shipping
          </span>
        </div>
        <div className="w-16 h-0.5 bg-gray-200 mx-4" />
        <div className="flex items-center">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
            step === 'payment' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'
          }`}>
            <CreditCard className="h-4 w-4" />
          </div>
          <span className={`ml-2 font-medium ${step === 'payment' ? 'text-indigo-600' : 'text-gray-500'}`}>
            Payment
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {step === 'shipping' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>

              <form onSubmit={handleShippingSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    required
                    value={shippingInfo.firstName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                  />
                  <Input
                    label="Last Name"
                    required
                    value={shippingInfo.lastName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Email"
                    type="email"
                    required
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    required
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                  />
                </div>

                <Input
                  label="Street Address"
                  required
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Input
                    label="City"
                    required
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                  />
                  <Input
                    label="Province"
                    required
                    value={shippingInfo.province}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, province: e.target.value })}
                  />
                  <Input
                    label="Postal Code"
                    required
                    value={shippingInfo.postalCode}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                  />
                </div>

                <div className="flex justify-between pt-4">
                  <Link
                    to="/cart"
                    className="inline-flex items-center text-gray-600 hover:text-gray-900"
                  >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back to Cart
                  </Link>
                  <Button type="submit">
                    Continue to Payment
                  </Button>
                </div>
              </form>
            </div>
          )}

          {step === 'payment' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Payment</h2>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <p className="text-yellow-800 text-sm">
                  <strong>Demo Mode:</strong> This is a demo checkout. No real payment will be processed.
                  Click "Place Order" to simulate a successful transaction.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 border border-indigo-200 bg-indigo-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      id="card"
                      name="payment"
                      checked
                      readOnly
                      className="h-4 w-4 text-indigo-600"
                    />
                    <label htmlFor="card" className="font-medium text-gray-900">
                      Credit/Debit Card (Demo)
                    </label>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-4">
                    <Input
                      label="Card Number"
                      placeholder="4242 4242 4242 4242"
                      disabled
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Expiry Date"
                        placeholder="MM/YY"
                        disabled
                      />
                      <Input
                        label="CVV"
                        placeholder="123"
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-6">
                <button
                  onClick={() => setStep('shipping')}
                  className="inline-flex items-center text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back to Shipping
                </button>
                <Button onClick={handlePayment} loading={loading}>
                  {loading ? 'Processing...' : 'Place Order'}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

            {/* Items */}
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.listingId} className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm line-clamp-1">{item.title}</p>
                    <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                    <p className="text-indigo-600 font-medium text-sm">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formattedSubtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
            </div>

            <div className="border-t border-gray-200 mt-4 pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
              <Shield className="h-4 w-4" />
              <span>Secure SSL Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
