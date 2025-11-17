import { client } from '@/lib/sanity'
import { PRODUCT_BY_SLUG_QUERY } from '@/lib/queries'
import { Product } from '@/types'
import { urlFor } from '@/lib/sanity'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getProduct(slug: string): Promise<Product | null> {
  return await client.fetch(PRODUCT_BY_SLUG_QUERY, { slug })
}

export default async function ProductPage({
  params,
}: {
  params: { slug: string }
}) {
  const product = await getProduct(params.slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <Link
          href="/products"
          className="text-primary-600 hover:text-primary-700 mb-8 inline-block"
        >
          ← Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 mb-4">
              {product.images && product.images[0] && (
                <Image
                  src={urlFor(product.images[0]).width(800).height(800).url()}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              )}
            </div>
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(1).map((image, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-lg overflow-hidden bg-gray-100"
                  >
                    <Image
                      src={urlFor(image).width(200).height(200).url()}
                      alt={`${product.name} ${index + 2}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div>
            {product.category && (
              <p className="text-primary-600 font-semibold mb-2">
                {product.category.title}
              </p>
            )}
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-primary-600 mb-6">
              ${product.price}
            </p>

            <p className="text-gray-700 mb-8 leading-relaxed">
              {product.description}
            </p>

            {product.inStock ? (
              <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-4 rounded-lg transition mb-4">
                Add to Cart
              </button>
            ) : (
              <button
                disabled
                className="w-full bg-gray-300 text-gray-500 font-semibold px-8 py-4 rounded-lg cursor-not-allowed mb-4"
              >
                Out of Stock
              </button>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Features</h2>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary-600 mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specifications */}
            {product.specifications && product.specifications.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Specifications</h2>
                <dl className="space-y-2">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="flex border-b border-gray-200 pb-2">
                      <dt className="font-semibold w-1/3">{spec.label}:</dt>
                      <dd className="text-gray-700 w-2/3">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
