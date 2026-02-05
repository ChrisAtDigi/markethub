import { useState } from 'react'
import { Plus, Edit, Trash2, GripVertical, FolderTree } from 'lucide-react'
import { categories } from '../../data/seedData'
import * as Icons from 'lucide-react'

const categoryStats = {
  fashion: { products: 156, sales: 2340 },
  electronics: { products: 89, sales: 1890 },
  home: { products: 234, sales: 1560 },
  health: { products: 67, sales: 980 },
  arts: { products: 123, sales: 780 },
  food: { products: 45, sales: 450 }
}

export default function AdminCategories() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600">Organize products into categories</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total Categories</p>
          <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Total Products</p>
          <p className="text-2xl font-bold text-gray-900">714</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">Active Categories</p>
          <p className="text-2xl font-bold text-green-600">{categories.length}</p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 border-b border-gray-100">
          <p className="text-sm text-gray-500">Drag to reorder categories</p>
        </div>
        <div className="divide-y divide-gray-100">
          {categories.map((category) => {
            const IconComponent = Icons[category.icon] || Icons.Tag
            const stats = categoryStats[category.slug] || { products: 0, sales: 0 }

            return (
              <div
                key={category.id}
                className="p-4 flex items-center gap-4 hover:bg-gray-50"
              >
                <button className="cursor-grab text-gray-400 hover:text-gray-600">
                  <GripVertical className="h-5 w-5" />
                </button>

                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <IconComponent className="h-6 w-6 text-indigo-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.description}</p>
                </div>

                <div className="text-center px-4">
                  <p className="text-lg font-bold text-gray-900">{stats.products}</p>
                  <p className="text-xs text-gray-500">Products</p>
                </div>

                <div className="text-center px-4">
                  <p className="text-lg font-bold text-gray-900">{stats.sales}</p>
                  <p className="text-xs text-gray-500">Sales</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    Active
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingCategory(category)}
                    className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
                  >
                    <Edit className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Add/Edit Category Modal */}
      {(showAddModal || editingCategory) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
                <input
                  type="text"
                  defaultValue={editingCategory?.name || ''}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  placeholder="Enter category name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                <input
                  type="text"
                  defaultValue={editingCategory?.slug || ''}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  placeholder="category-slug"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  defaultValue={editingCategory?.description || ''}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  rows={2}
                  placeholder="Brief description"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
                <select
                  defaultValue={editingCategory?.icon || 'Tag'}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white"
                >
                  <option value="Shirt">Shirt (Fashion)</option>
                  <option value="Smartphone">Smartphone (Electronics)</option>
                  <option value="Home">Home (Home & Garden)</option>
                  <option value="Heart">Heart (Health)</option>
                  <option value="Palette">Palette (Arts)</option>
                  <option value="Coffee">Coffee (Food)</option>
                  <option value="Tag">Tag (General)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setEditingCategory(null)
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                {editingCategory ? 'Save Changes' : 'Add Category'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
