import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types'
import { urlFor } from '@/lib/sanity'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug.current}`}>
      <div className="group cursor-pointer">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
          {product.images && product.images[0] && (
            <Image
              src={urlFor(product.images[0]).width(500).height(500).url()}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-semibold text-lg">Out of Stock</span>
            </div>
          )}
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition">
            {product.name}
          </h3>
          <p className="mt-1 text-gray-600 line-clamp-2">{product.description}</p>
          <p className="mt-2 text-xl font-bold text-primary-600">${product.price}</p>
        </div>
      </div>
    </Link>
  )
}
