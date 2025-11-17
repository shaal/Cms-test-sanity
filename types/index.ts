export interface Product {
  _id: string
  name: string
  slug: {
    current: string
  }
  images: any[]
  description: string
  price: number
  category?: Category
  features?: string[]
  specifications?: {
    label: string
    value: string
  }[]
  inStock: boolean
  featured?: boolean
}

export interface Category {
  _id: string
  title: string
  slug: {
    current: string
  }
  description?: string
}

export interface Homepage {
  title: string
  heroTitle: string
  heroSubtitle: string
  heroImage: any
  featuredProducts?: Product[]
}

export interface Feature {
  title: string
  description: string
  icon?: string
}

export interface About {
  title: string
  subtitle?: string
  image?: any
  story?: any[]
  mission?: string
  values?: Feature[]
}
