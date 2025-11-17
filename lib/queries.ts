export const HOMEPAGE_QUERY = `*[_type == "homepage"][0]{
  title,
  heroTitle,
  heroSubtitle,
  heroImage,
  "featuredProducts": featuredProducts[]->{
    _id,
    name,
    slug,
    price,
    images,
    description,
    inStock
  }
}`

export const PRODUCTS_QUERY = `*[_type == "product"] | order(_createdAt desc){
  _id,
  name,
  slug,
  price,
  images,
  description,
  inStock,
  featured,
  category->{
    title,
    slug
  }
}`

export const PRODUCT_BY_SLUG_QUERY = `*[_type == "product" && slug.current == $slug][0]{
  _id,
  name,
  slug,
  price,
  images,
  description,
  features,
  specifications,
  inStock,
  category->{
    title,
    slug
  }
}`

export const CATEGORIES_QUERY = `*[_type == "category"] | order(title asc){
  _id,
  title,
  slug,
  description
}`

export const PRODUCTS_BY_CATEGORY_QUERY = `*[_type == "product" && category._ref == $categoryId]{
  _id,
  name,
  slug,
  price,
  images,
  description,
  inStock
}`

export const ABOUT_QUERY = `*[_type == "about"][0]{
  title,
  subtitle,
  image,
  story,
  mission,
  "values": values[]->{
    title,
    description,
    icon
  }
}`

export const FEATURED_PRODUCTS_QUERY = `*[_type == "product" && featured == true][0...6]{
  _id,
  name,
  slug,
  price,
  images,
  description,
  inStock
}`
