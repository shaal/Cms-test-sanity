import { client } from '@/lib/sanity'
import { ABOUT_QUERY } from '@/lib/queries'
import { About } from '@/types'
import { urlFor } from '@/lib/sanity'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'

async function getAbout(): Promise<About | null> {
  return await client.fetch(ABOUT_QUERY)
}

export default async function AboutPage() {
  const about = await getAbout()

  // Default content if CMS is not configured
  if (!about) {
    return (
      <div className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">About BackPack Co.</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="aspect-video bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg"></div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Story</h2>
              <p className="text-gray-700 mb-4">
                BackPack Co. was founded with a simple mission: to create the perfect backpack
                for modern adventurers. We believe that quality gear shouldn't be a luxury,
                and that everyone deserves a backpack that's comfortable, durable, and stylish.
              </p>
              <p className="text-gray-700 mb-4">
                Our journey began in 2020 when our founder, frustrated with the lack of
                quality backpacks on the market, decided to design their own. What started
                as a personal project quickly grew into a passion for creating the best
                backpacks possible.
              </p>
              <p className="text-gray-700">
                Today, we're proud to offer a range of backpacks that combine innovative
                design, premium materials, and thoughtful features to help you carry what
                matters most.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-8 mb-16">
            <h2 className="text-2xl font-bold mb-4 text-center">Our Mission</h2>
            <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
              To create sustainable, high-quality backpacks that enhance every adventure
              while minimizing our environmental impact.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-8 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">💪</div>
                <h3 className="text-xl font-semibold mb-2">Quality First</h3>
                <p className="text-gray-600">
                  We never compromise on quality. Every product is built to last.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
                <p className="text-gray-600">
                  We're committed to reducing our environmental footprint.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">❤️</div>
                <h3 className="text-xl font-semibold mb-2">Customer Focus</h3>
                <p className="text-gray-600">
                  Your satisfaction is our top priority. Always.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">{about.title}</h1>
        {about.subtitle && (
          <p className="text-xl text-gray-600 mb-12">{about.subtitle}</p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {about.image && (
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image
                src={urlFor(about.image).width(800).height(600).url()}
                alt={about.title}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div>
            {about.story && (
              <div className="prose prose-lg max-w-none">
                <PortableText value={about.story} />
              </div>
            )}
          </div>
        </div>

        {about.mission && (
          <div className="bg-gray-50 rounded-lg p-8 mb-16">
            <h2 className="text-2xl font-bold mb-4 text-center">Our Mission</h2>
            <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
              {about.mission}
            </p>
          </div>
        )}

        {about.values && about.values.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-8 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {about.values.map((value, index) => (
                <div key={index} className="text-center">
                  {value.icon && <div className="text-4xl mb-4">{value.icon}</div>}
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
