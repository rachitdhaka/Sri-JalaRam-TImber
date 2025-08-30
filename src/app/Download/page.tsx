"use client";

import Layout from "../components/Layout";
import Button from "../components/Button";
import { Download as DownloadIcon, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function CatalogPage() {
  const catalogs = [
    {
      title: "Residential Doors Catalog",
      img: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80",
      file: "/catalog/Residential-Doors.pdf",
      points: [
        "Elegant designs for homes & villas",
        "Variety of wood finishes & textures",
        "Durability & craftsmanship details",
      ],
    },
    {
      title: "Commercial Doors Catalog",
      img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
      file: "/catalog/Commercial-Doors.pdf",
      points: [
        "Heavy-duty doors for offices & institutions",
        "Fire-resistant and security options",
        "Custom sizes available for projects",
      ],
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-b from-[#f8f5f2] to-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Download Our <span className="text-[#8B4513]">Catalogs</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-700 max-w-2xl mx-auto"
          >
            Choose the right catalog for your needs — whether for your home or
            commercial project.
          </motion.p>
        </div>
      </section>

      {/* Two-column Catalogs */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {catalogs.map((cat, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {/* Image */}
              <img
                src={cat.img}
                alt={cat.title}
                className="rounded-lg shadow-md mb-6 w-full h-64 object-cover"
              />

              {/* Title */}
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {cat.title}
              </h2>

              {/* Highlights */}
              <ul className="space-y-3 text-gray-700 mb-6 flex-1">
                {cat.points.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-[#8B4513] mt-1 mr-2" />
                    {point}
                  </li>
                ))}
              </ul>

              {/* Download Button */}
              <a href={cat.file} download className="mt-auto">
                <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
                  <DownloadIcon className="w-5 h-5" />
                  Download {cat.title}
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
