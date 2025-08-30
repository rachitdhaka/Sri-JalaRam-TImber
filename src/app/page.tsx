"use client";
import Image from "next/image";
import Button from "./components/Button";
import {
  CheckCircleIcon,
  AwardIcon,
  ClockIcon,
  ChevronRightIcon,
} from "lucide-react";
import Link from "next/link";
import Layout from "./components/Layout";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    {
      icon: <CheckCircleIcon className="w-6 h-6 text-[#8B4513]" />,
      title: "Latest Designs",
      description:
        "Contemporary and traditional door designs to match any architectural style.",
    },
    {
      icon: <AwardIcon className="w-6 h-6 text-[#8B4513]" />,
      title: "Best Quality Standards",
      description:
        "Premium materials and expert craftsmanship for doors that last generations.",
    },
    {
      icon: <ClockIcon className="w-6 h-6 text-[#8B4513]" />,
      title: "25+ Years of Experience",
      description:
        "Trusted expertise in creating the finest wooden doors since 1998.",
    },
  ];

  const stats = [
    { value: "10,000+", label: "Doors Manufactured" },
    { value: "5,000+", label: "Happy Customers" },
    { value: "25+", label: "Years of Excellence" },
    { value: "100+", label: "Design Options" },
  ];

  const products = [
    {
      title: "Modern Elegance",
      desc: "Contemporary design with clean lines and premium finish.",
      img: "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1035&q=80",
    },
    {
      title: "Classic Heritage",
      desc: "Traditional craftsmanship with intricate details and solid wood.",
      img: "https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=1036&q=80",
    },
    {
      title: "Premium Laminate",
      desc: "Durable laminate finish with modern design and excellent resistance.",
      img: "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=987&q=80",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517646331032-9e8d5b69cec6?auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10 z-0"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              The Perfect Wooden Door for Every Home & Office
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 md:mb-10">
              Crafted with precision, designed with passion. Elevate your space
              with our premium wooden doors.
            </p>
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Button size="lg">Download Catalogue</Button>
              <Link
                href="/Gallery"
                className="inline-flex items-center text-[#8B4513] font-medium hover:underline"
              >
                Explore Our Collection
                <ChevronRightIcon className="ml-1 w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-[#f8f5f2]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-4"
            >
              Our Premium Door Collection
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-gray-700 max-w-2xl mx-auto"
            >
              Discover our range of meticulously crafted wooden doors, designed
              to enhance the beauty and security of your space.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((item, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-transform hover:scale-[1.03]"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.3, duration: 0.8 }}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 mb-4">{item.desc}</p>
                  <Link
                    href="/gallery"
                    className="text-[#8B4513] font-medium hover:underline inline-flex items-center"
                  >
                    View Details <ChevronRightIcon className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/Gallery">
              <Button variant="outline">View All Designs</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-4"
            >
              Why Choose Sri Jalaram Timber?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-gray-700 max-w-2xl mx-auto"
            >
              We combine traditional craftsmanship with modern technology to
              create doors that stand the test of time.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg border border-gray-100 shadow-md hover:shadow-lg transition"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3, duration: 0.7 }}
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-700">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-[#8B4513] to-[#5c3310] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3, duration: 0.8 }}
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base opacity-90">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <motion.div
          className="container mx-auto px-4 md:px-6"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-[#f8f5f2] to-[#f1e7df] rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between shadow-md hover:shadow-xl transition">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Ready to enhance your space?
              </h2>
              <p className="text-gray-700">
                Browse our catalogue to find the perfect door for your home or
                office.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
             <Link href="/Download">
                <Button variant="outline" size="lg">
                  Download Catalogue
                </Button>
              </Link>
              <Link href="/Contact">
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
