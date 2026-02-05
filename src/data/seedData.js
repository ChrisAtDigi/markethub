// Demo seed data for MarketHub MVP Lite
// This data can be used for local development or seeded to Firestore

export const categories = [
  {
    id: 'fashion',
    name: 'Fashion & Accessories',
    slug: 'fashion',
    icon: 'Shirt',
    description: 'Clothing, jewelry, bags and more'
  },
  {
    id: 'electronics',
    name: 'Electronics & Gadgets',
    slug: 'electronics',
    icon: 'Smartphone',
    description: 'Tech devices and accessories'
  },
  {
    id: 'home',
    name: 'Home & Garden',
    slug: 'home',
    icon: 'Home',
    description: 'Furniture, decor, and outdoor'
  },
  {
    id: 'health',
    name: 'Health & Beauty',
    slug: 'health',
    icon: 'Heart',
    description: 'Wellness and personal care'
  },
  {
    id: 'arts',
    name: 'Arts & Crafts',
    slug: 'arts',
    icon: 'Palette',
    description: 'Handmade and creative goods'
  },
  {
    id: 'food',
    name: 'Food & Beverages',
    slug: 'food',
    icon: 'Coffee',
    description: 'Gourmet food and drinks'
  }
]

export const vendors = [
  {
    id: 'vendor-1',
    businessName: 'Cape Crafts Co.',
    bio: 'Handmade goods from Cape Town artisans. Supporting local communities since 2020.',
    logoURL: 'https://api.dicebear.com/7.x/initials/svg?seed=CC',
    bannerURL: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200',
    rating: 4.8,
    reviewCount: 124,
    location: 'Cape Town'
  },
  {
    id: 'vendor-2',
    businessName: 'Tech Trends SA',
    bio: 'Your one-stop shop for the latest gadgets and electronics at competitive prices.',
    logoURL: 'https://api.dicebear.com/7.x/initials/svg?seed=TT',
    bannerURL: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200',
    rating: 4.5,
    reviewCount: 89,
    location: 'Johannesburg'
  },
  {
    id: 'vendor-3',
    businessName: 'Green Living Store',
    bio: 'Eco-friendly products for sustainable living. Every purchase plants a tree.',
    logoURL: 'https://api.dicebear.com/7.x/initials/svg?seed=GL',
    bannerURL: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200',
    rating: 4.9,
    reviewCount: 67,
    location: 'Durban'
  }
]

export const listings = [
  {
    id: 'listing-1',
    vendorId: 'vendor-1',
    vendorName: 'Cape Crafts Co.',
    title: 'Handwoven Basket Set',
    description: 'Beautiful set of 3 handwoven baskets made by local artisans. Perfect for storage or decoration. Each basket is unique with traditional patterns.',
    price: 450,
    currency: 'ZAR',
    images: [
      'https://images.unsplash.com/photo-1595408076683-5d0c284c0347?w=600',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600'
    ],
    category: 'arts',
    inventory: 15,
    rating: 4.7,
    reviewCount: 23
  },
  {
    id: 'listing-2',
    vendorId: 'vendor-2',
    vendorName: 'Tech Trends SA',
    title: 'Wireless Bluetooth Earbuds',
    description: 'Premium wireless earbuds with active noise cancellation. 24-hour battery life with charging case. IPX5 water resistant.',
    price: 899,
    currency: 'ZAR',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600'
    ],
    category: 'electronics',
    inventory: 50,
    rating: 4.4,
    reviewCount: 56
  },
  {
    id: 'listing-3',
    vendorId: 'vendor-3',
    vendorName: 'Green Living Store',
    title: 'Bamboo Cutlery Set',
    description: 'Eco-friendly bamboo cutlery set with carrying case. Includes fork, knife, spoon, chopsticks and straw. Perfect for on-the-go meals.',
    price: 189,
    currency: 'ZAR',
    images: [
      'https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?w=600'
    ],
    category: 'home',
    inventory: 100,
    rating: 4.9,
    reviewCount: 34
  },
  {
    id: 'listing-4',
    vendorId: 'vendor-1',
    vendorName: 'Cape Crafts Co.',
    title: 'Beaded Necklace - Ocean Blue',
    description: 'Stunning handcrafted beaded necklace in ocean blue tones. Made with recycled glass beads. Adjustable length.',
    price: 320,
    currency: 'ZAR',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600'
    ],
    category: 'fashion',
    inventory: 25,
    rating: 4.8,
    reviewCount: 18
  },
  {
    id: 'listing-5',
    vendorId: 'vendor-2',
    vendorName: 'Tech Trends SA',
    title: 'Portable Power Bank 20000mAh',
    description: 'High-capacity portable charger with fast charging. Dual USB-A and USB-C ports. LED battery indicator.',
    price: 549,
    currency: 'ZAR',
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600'
    ],
    category: 'electronics',
    inventory: 75,
    rating: 4.3,
    reviewCount: 42
  },
  {
    id: 'listing-6',
    vendorId: 'vendor-3',
    vendorName: 'Green Living Store',
    title: 'Organic Cotton Tote Bag',
    description: 'Large organic cotton tote bag with internal pocket. Sturdy handles, machine washable. Replaces hundreds of plastic bags.',
    price: 145,
    currency: 'ZAR',
    images: [
      'https://images.unsplash.com/photo-1597633125097-5a9ae3d1a6d4?w=600'
    ],
    category: 'fashion',
    inventory: 200,
    rating: 4.6,
    reviewCount: 29
  },
  {
    id: 'listing-7',
    vendorId: 'vendor-1',
    vendorName: 'Cape Crafts Co.',
    title: 'Hand-painted Ceramic Mug',
    description: 'Unique hand-painted ceramic mug with African-inspired designs. Microwave and dishwasher safe. 350ml capacity.',
    price: 185,
    currency: 'ZAR',
    images: [
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600'
    ],
    category: 'home',
    inventory: 40,
    rating: 4.7,
    reviewCount: 31
  },
  {
    id: 'listing-8',
    vendorId: 'vendor-3',
    vendorName: 'Green Living Store',
    title: 'Natural Skincare Gift Set',
    description: 'Luxurious gift set with natural body butter, lip balm, and hand cream. Made with organic shea butter and essential oils.',
    price: 425,
    currency: 'ZAR',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600'
    ],
    category: 'health',
    inventory: 30,
    rating: 4.9,
    reviewCount: 47
  }
]

// Helper function to get listings by category
export const getListingsByCategory = (categorySlug) => {
  return listings.filter(listing => listing.category === categorySlug)
}

// Helper function to get listings by vendor
export const getListingsByVendor = (vendorId) => {
  return listings.filter(listing => listing.vendorId === vendorId)
}

// Helper function to get vendor by ID
export const getVendorById = (vendorId) => {
  return vendors.find(vendor => vendor.id === vendorId)
}

// Helper function to get listing by ID
export const getListingById = (listingId) => {
  return listings.find(listing => listing.id === listingId)
}

// Helper function to get category by slug
export const getCategoryBySlug = (slug) => {
  return categories.find(category => category.slug === slug)
}

// Format price in ZAR
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR'
  }).format(price)
}
