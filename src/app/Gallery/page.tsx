'use client'

import { useState } from 'react'
import Layout from '../components/Layout'
import Button from '../components/Button'
export default function GalleryPage() {
  // Removed category filter

  const doors = [
    {
      id: 1,
      name: 'Modern Minimalist',
      
      image:
        'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1035&q=80',
    },
    {
      id: 2,
      name: 'Classic Mahogany',
    
      image:
        'https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=1036&q=80',
    },
    {
      id: 3,
      name: 'Contemporary Panel',
     
      image:
        'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=987&q=80',
    },
    {
      id: 4,
      name: 'Rustic Charm',
      
      image:
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1169&q=80',
    },
    {
      id: 5,
      name: 'Sleek Flush',
      
      image:
        'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&w=776&q=80',
    },
    {
      id: 6,
      name: 'Victorian Elegance',
     
      image:
        'https://images.unsplash.com/photo-1518733057094-95b53143d2a7?auto=format&fit=crop&w=1965&q=80',
    },
    {
      id: 7,
      name: 'Urban Loft',
     
      image:
        'https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=1170&q=80',
    },
    
    {
      id: 9,
      name: 'Contemporary Glass',
     
      image:
        'https://images.unsplash.com/photo-1506377295352-e3154d43ea9e?auto=format&fit=crop&w=1170&q=80',
    },
  ]

  // Always show all doors
  const filteredDoors = doors;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-28 pb-8 md:pt-36 md:pb-12 bg-[#f8f5f2]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Door Gallery
            </h1>
            <p className="text-lg text-gray-700">
              Explore our collection of premium wooden doors crafted for beauty,
              durability, and security.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredDoors.map((door) => (
              <div
                key={door.id}
                className="group relative bg-white rounded-lg overflow-hidden shadow-md transition-all "
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={door.image}
                    alt={door.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {door.name}
                  </h3>
                  
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-[#8B4513] text-white rounded-lg p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Can&apos;t find what you&apos;re looking for?
            </h2>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              We offer custom door solutions tailored to your specific
              requirements and preferences.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button variant="secondary">Contact For Custom Order</Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Download Catalogue
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
