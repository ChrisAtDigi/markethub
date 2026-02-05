import {
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  DollarSign,
  Eye,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { formatPrice } from '../../data/seedData'

const metrics = [
  { label: 'Page Views', value: '124,892', change: '+15.3%', trend: 'up' },
  { label: 'Unique Visitors', value: '45,234', change: '+8.7%', trend: 'up' },
  { label: 'Conversion Rate', value: '3.42%', change: '-0.5%', trend: 'down' },
  { label: 'Avg. Order Value', value: formatPrice(856), change: '+12.1%', trend: 'up' },
]

const topPages = [
  { page: '/browse', views: 34521, bounce: '32%' },
  { page: '/product/wireless-earbuds', views: 12456, bounce: '28%' },
  { page: '/', views: 11234, bounce: '45%' },
  { page: '/product/handwoven-basket', views: 8765, bounce: '25%' },
  { page: '/vendor/cape-crafts', views: 6543, bounce: '35%' },
]

const trafficSources = [
  { source: 'Organic Search', visits: 45234, percentage: 42 },
  { source: 'Direct', visits: 28123, percentage: 26 },
  { source: 'Social Media', visits: 18456, percentage: 17 },
  { source: 'Referral', visits: 10234, percentage: 10 },
  { source: 'Email', visits: 5432, percentage: 5 },
]

const salesByCategory = [
  { category: 'Electronics', sales: 89450, percentage: 35 },
  { category: 'Fashion', sales: 64230, percentage: 25 },
  { category: 'Home & Garden', sales: 51280, percentage: 20 },
  { category: 'Arts & Crafts', sales: 30768, percentage: 12 },
  { category: 'Health & Beauty', sales: 20512, percentage: 8 },
]

export default function AdminAnalytics() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600">Track marketplace performance and trends</p>
        </div>
        <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>This year</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">{metric.label}</p>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.trend === 'up' ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
                {metric.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Revenue Overview</h3>
          <div className="h-64 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-indigo-300 mx-auto mb-2" />
              <p className="text-gray-500">Revenue chart visualization</p>
              <p className="text-sm text-gray-400">Integrate with Chart.js or Recharts</p>
            </div>
          </div>
        </div>

        {/* Orders Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Orders Trend</h3>
          <div className="h-64 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <ShoppingCart className="h-12 w-12 text-green-300 mx-auto mb-2" />
              <p className="text-gray-500">Orders chart visualization</p>
              <p className="text-sm text-gray-400">Integrate with Chart.js or Recharts</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Pages */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Top Pages</h3>
          </div>
          <div className="p-6 space-y-4">
            {topPages.map((page, index) => (
              <div key={page.page} className="flex items-center gap-3">
                <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{page.page}</p>
                  <p className="text-sm text-gray-500">{page.views.toLocaleString()} views</p>
                </div>
                <span className="text-sm text-gray-500">{page.bounce} bounce</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Traffic Sources</h3>
          </div>
          <div className="p-6 space-y-4">
            {trafficSources.map((source) => (
              <div key={source.source}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">{source.source}</span>
                  <span className="text-sm text-gray-500">{source.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{source.visits.toLocaleString()} visits</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sales by Category */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Sales by Category</h3>
          </div>
          <div className="p-6 space-y-4">
            {salesByCategory.map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">{cat.category}</span>
                  <span className="text-sm font-medium text-gray-900">{formatPrice(cat.sales)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{cat.percentage}% of total</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
