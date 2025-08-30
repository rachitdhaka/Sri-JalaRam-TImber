"use client";

import Link from "next/link";
import Layout from "../components/Layout";
import Button from "../components/Button";
import {
  Check as CheckIcon,
  Users as UsersIcon,
  ShieldCheck as ShieldCheckIcon,
  Award as AwardIcon,
} from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  const values = [
    {
      icon: <ShieldCheckIcon className="w-7 h-7 text-[#8B4513]" />,
      title: "Quality",
      description: "We never compromise on materials or craftsmanship.",
    },
    {
      icon: <UsersIcon className="w-7 h-7 text-[#8B4513]" />,
      title: "Customer Satisfaction",
      description: "Your happiness with our products is our ultimate goal.",
    },
    {
      icon: <AwardIcon className="w-7 h-7 text-[#8B4513]" />,
      title: "Excellence",
      description: "We strive for perfection in every door we create.",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-gradient-to-b from-[#f8f5f2] to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About <span className="text-[#8B4513]">Sri Jalaram Timber</span>
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Crafting excellence in wooden doors for over{" "}
              <span className="font-semibold text-[#8B4513]">25 years</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Founded in 1998, Sri Jalaram Timber began as a small family
                workshop dedicated to creating beautiful wooden doors...
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Over the years, we have grown from a modest workshop to a
                state-of-the-art manufacturing facility...
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, we are proud to have served thousands of customers across
                the country...
              </p>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1580901369227-308f6f40bdeb?auto=format&fit=crop&w=1172&q=80"
                alt="Woodworking craftsmanship"
                className="rounded-xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-xl hidden md:block">
                <div className="text-[#8B4513] font-bold text-4xl">25+</div>
                <div className="text-gray-700 text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-gradient-to-r from-[#f8f5f2] to-[#fdfdfc]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Manufacturing Process
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              We follow a meticulous process to ensure every door we produce
              meets our high standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Material Selection",
              "Design & Planning",
              "Precision Crafting",
              "Quality Assurance",
            ].map((step, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                whileHover={{ scale: 1.03 }}
              >
                <div className="w-12 h-12 bg-[#8B4513] text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 shadow-md">
                  {i + 1}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {step}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {step === "Material Selection"
                    ? "We carefully source the finest timber..."
                    : step === "Design & Planning"
                    ? "Our expert designers create balanced designs..."
                    : step === "Precision Crafting"
                    ? "Our craftsmen blend traditional techniques with modern tech..."
                    : "Every door undergoes rigorous quality checks..."}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              These principles guide everything we do at Sri Jalaram Timber.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 rounded-xl border border-gray-100 shadow-md hover:shadow-xl transition-shadow"
                whileHover={{ y: -6 }}
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-700">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 bg-gradient-to-r from-[#f8f5f2] to-white">
        <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=1180&q=80"
              alt="Quality testing"
              className="rounded-xl shadow-2xl w-full h-auto"
            />
          </motion.div>
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Quality Assurance
            </h2>
            <ul className="space-y-4 text-gray-700">
              {[
                "Rigorous material inspection before production",
                "Multiple quality checks during manufacturing",
                "Final inspection by senior quality managers",
                "Adherence to international quality standards",
                "Extended warranty on all our products",
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckIcon className="w-5 h-5 text-[#8B4513] mt-1 mr-3" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <motion.div
          className="container mx-auto px-4 md:px-6"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-[#8B4513] to-[#a5642a] text-white rounded-2xl p-10 md:p-14 text-center shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to enhance your space with our premium doors?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Browse our collection or contact us to discuss your specific
              requirements.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/gallery">
                <Button variant="secondary" className="shadow-md">
                  Explore Our Gallery
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white/20"
                >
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
