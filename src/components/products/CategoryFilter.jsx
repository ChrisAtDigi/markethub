import { categories } from '../../data/seedData'
import * as Icons from 'lucide-react'

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>

      {/* All categories button */}
      <button
        onClick={() => onSelect(null)}
        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
          selected === null
            ? 'bg-indigo-100 text-indigo-700 font-medium'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        All Products
      </button>

      {/* Category buttons */}
      {categories.map((category) => {
        const IconComponent = Icons[category.icon] || Icons.Tag
        return (
          <button
            key={category.id}
            onClick={() => onSelect(category.slug)}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              selected === category.slug
                ? 'bg-indigo-100 text-indigo-700 font-medium'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <IconComponent className="h-4 w-4" />
            <span>{category.name}</span>
          </button>
        )
      })}
    </div>
  )
}
