import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity'

interface HeroProps {
  title: string
  subtitle: string
  image: any
}

export default function Hero({ title, subtitle, image }: HeroProps) {
  return (
    <div className="relative h-[600px] flex items-center">
      {image && (
        <Image
          src={urlFor(image).width(1920).height(600).url()}
          alt="Hero"
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black bg-opacity-40" />
      <div className="relative container mx-auto px-4 text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 max-w-3xl">
          {title}
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl">
          {subtitle}
        </p>
        <Link
          href="/products"
          className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg transition"
        >
          Shop Now
        </Link>
      </div>
    </div>
  )
}
