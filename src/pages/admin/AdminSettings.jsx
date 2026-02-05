import { useState } from 'react'
import {
  Store,
  CreditCard,
  Mail,
  Bell,
  Shield,
  Globe,
  Palette,
  Save
} from 'lucide-react'

const settingsSections = [
  { id: 'general', label: 'General', icon: Store },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'localization', label: 'Localization', icon: Globe },
  { id: 'appearance', label: 'Appearance', icon: Palette },
]

export default function AdminSettings() {
  const [activeSection, setActiveSection] = useState('general')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">Configure your marketplace settings</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          <Save className="h-4 w-4" />
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="flex gap-8">
        {/* Settings Navigation */}
        <div className="w-56 flex-shrink-0">
          <nav className="space-y-1">
            {settingsSections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {section.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1 bg-white rounded-xl shadow-sm p-6">
          {activeSection === 'general' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">General Settings</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Marketplace Name
                </label>
                <input
                  type="text"
                  defaultValue="MarketHub"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  defaultValue="Your trusted marketplace for quality products"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  defaultValue="hello@markethub.co.za"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Support Phone
                </label>
                <input
                  type="tel"
                  defaultValue="+27 21 123 4567"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <textarea
                  rows={2}
                  defaultValue="123 Main Street, Cape Town, 8001"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          )}

          {activeSection === 'payments' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Payment Settings</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Platform Commission (%)
                </label>
                <input
                  type="number"
                  defaultValue="10"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
                <p className="text-sm text-gray-500 mt-1">Commission charged on each sale</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Payment Gateways
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" defaultChecked className="rounded text-indigo-600" />
                    <div>
                      <p className="font-medium">PayFast</p>
                      <p className="text-sm text-gray-500">South African payment gateway</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="rounded text-indigo-600" />
                    <div>
                      <p className="font-medium">Stripe</p>
                      <p className="text-sm text-gray-500">International payments</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="rounded text-indigo-600" />
                    <div>
                      <p className="font-medium">PayPal</p>
                      <p className="text-sm text-gray-500">PayPal checkout</p>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Vendor Payout Frequency
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white">
                  <option>Weekly</option>
                  <option>Bi-weekly</option>
                  <option>Monthly</option>
                </select>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Notification Settings</h2>

              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">New Order Notifications</p>
                    <p className="text-sm text-gray-500">Receive alerts for new orders</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded text-indigo-600 h-5 w-5" />
                </label>

                <label className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Vendor Applications</p>
                    <p className="text-sm text-gray-500">Notify when new vendors apply</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded text-indigo-600 h-5 w-5" />
                </label>

                <label className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Low Stock Alerts</p>
                    <p className="text-sm text-gray-500">Alert when products are low on stock</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded text-indigo-600 h-5 w-5" />
                </label>

                <label className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Customer Reviews</p>
                    <p className="text-sm text-gray-500">Notify for new product reviews</p>
                  </div>
                  <input type="checkbox" className="rounded text-indigo-600 h-5 w-5" />
                </label>

                <label className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Weekly Reports</p>
                    <p className="text-sm text-gray-500">Receive weekly performance summary</p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded text-indigo-600 h-5 w-5" />
                </label>
              </div>
            </div>
          )}

          {activeSection === 'email' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Email Settings</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Provider
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white">
                  <option>SendGrid</option>
                  <option>Resend</option>
                  <option>Mailgun</option>
                  <option>AWS SES</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Email
                </label>
                <input
                  type="email"
                  defaultValue="noreply@markethub.co.za"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Name
                </label>
                <input
                  type="text"
                  defaultValue="MarketHub"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="pt-4 border-t">
                <h3 className="font-medium text-gray-900 mb-3">Email Templates</h3>
                <div className="space-y-2">
                  {['Order Confirmation', 'Shipping Update', 'Welcome Email', 'Password Reset', 'Vendor Approval'].map((template) => (
                    <button
                      key={template}
                      className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50 flex items-center justify-between"
                    >
                      <span>{template}</span>
                      <span className="text-indigo-600 text-sm">Edit</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Security Settings</h2>

              <label className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500">Require 2FA for admin accounts</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-indigo-600 h-5 w-5" />
              </label>

              <label className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">SSL Enforcement</p>
                  <p className="text-sm text-gray-500">Force HTTPS connections</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-indigo-600 h-5 w-5" />
              </label>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Session Timeout (minutes)
                </label>
                <input
                  type="number"
                  defaultValue="60"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Login Attempts
                </label>
                <input
                  type="number"
                  defaultValue="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          )}

          {activeSection === 'localization' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Localization Settings</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Default Currency
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white">
                  <option>ZAR - South African Rand</option>
                  <option>USD - US Dollar</option>
                  <option>EUR - Euro</option>
                  <option>GBP - British Pound</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Default Language
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white">
                  <option>English</option>
                  <option>Afrikaans</option>
                  <option>Zulu</option>
                  <option>Xhosa</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Timezone
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white">
                  <option>Africa/Johannesburg (SAST)</option>
                  <option>UTC</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Format
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white">
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Appearance Settings</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Primary Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    defaultValue="#6366f1"
                    className="w-12 h-10 rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    defaultValue="#6366f1"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Logo
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <p className="text-gray-500">Drag and drop logo here, or click to browse</p>
                  <p className="text-sm text-gray-400 mt-1">Recommended: 200x60px, PNG or SVG</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Favicon
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <p className="text-gray-500">Drag and drop favicon here, or click to browse</p>
                  <p className="text-sm text-gray-400 mt-1">Recommended: 32x32px, ICO or PNG</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
