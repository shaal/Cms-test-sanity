import { client } from '@/lib/sanity'
import { PRODUCTS_QUERY, CATEGORIES_QUERY } from '@/lib/queries'
import { Product, Category } from '@/types'
import ProductCard from '@/components/ProductCard'

async function getProducts(): Promise<Product[]> {
  return await client.fetch(PRODUCTS_QUERY)
}

async function getCategories(): Promise<Category[]> {
  return await client.fetch(CATEGORIES_QUERY)
}

export default async function ProductsPage() {
  const products = await getProducts()
  const categories = await getCategories()

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">Our Products</h1>
        <p className="text-gray-600 mb-12 max-w-2xl">
          Explore our collection of premium backpacks designed for every adventure.
        </p>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-semibold mb-4">Categories</h2>
            <div className="flex flex-wrap gap-4">
              {categories.map((category) => (
                <a
                  key={category._id}
                  href={`#${category.slug.current}`}
                  className="px-4 py-2 bg-gray-100 hover:bg-primary-600 hover:text-white rounded-lg transition"
                >
                  {category.title}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-4">No Products Yet</h2>
            <p className="text-gray-600 mb-8">
              Please add products through your Sanity CMS to see them here.
            </p>
            <a
              href="/studio"
              className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg transition"
            >
              Go to CMS
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
