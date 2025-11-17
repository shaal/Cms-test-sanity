import { client } from '@/lib/sanity'
import { HOMEPAGE_QUERY, FEATURED_PRODUCTS_QUERY } from '@/lib/queries'
import { Homepage, Product } from '@/types'
import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'

async function getHomepage(): Promise<Homepage | null> {
  return await client.fetch(HOMEPAGE_QUERY)
}

async function getFeaturedProducts(): Promise<Product[]> {
  return await client.fetch(FEATURED_PRODUCTS_QUERY)
}

export default async function Home() {
  const homepage = await getHomepage()
  const featuredProducts = await getFeaturedProducts()

  // Default content if CMS is not configured
  if (!homepage) {
    return (
      <div>
        <div className="relative h-[600px] flex items-center bg-gradient-to-r from-primary-600 to-primary-800">
          <div className="container mx-auto px-4 text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 max-w-3xl">
              Premium Backpacks for Every Journey
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl">
              Discover our collection of high-quality backpacks designed for comfort, durability, and style.
            </p>
            <Link
              href="/products"
              className="inline-block bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition"
            >
              Shop Now
            </Link>
          </div>
        </div>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">
              Configure Your Sanity CMS
            </h2>
            <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
              To see your content here, please set up your Sanity project and add content through the CMS.
              Check the README.md for setup instructions.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🎒</div>
                <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
                <p className="text-gray-600">
                  Made with durable materials that withstand the test of time
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">✈️</div>
                <h3 className="text-xl font-semibold mb-2">Travel Ready</h3>
                <p className="text-gray-600">
                  Designed for travelers who demand comfort and functionality
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">♻️</div>
                <h3 className="text-xl font-semibold mb-2">Sustainable</h3>
                <p className="text-gray-600">
                  Eco-friendly materials and ethical manufacturing practices
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div>
      <Hero
        title={homepage.heroTitle}
        subtitle={homepage.heroSubtitle}
        image={homepage.heroImage}
      />

      {/* Featured Products */}
      {(featuredProducts.length > 0 || homepage.featuredProducts?.length) && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {(homepage.featuredProducts || featuredProducts).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                href="/products"
                className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg transition"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🎒</div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                Made with durable materials that withstand the test of time
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✈️</div>
              <h3 className="text-xl font-semibold mb-2">Travel Ready</h3>
              <p className="text-gray-600">
                Designed for travelers who demand comfort and functionality
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-semibold mb-2">Sustainable</h3>
              <p className="text-gray-600">
                Eco-friendly materials and ethical manufacturing practices
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
