'use client'

import Layout from '../components/Layout'
import Button from '../components/Button'
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon } from 'lucide-react'

export default function ContactPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-28 pb-8 md:pt-36 md:pb-12 bg-[#f8f5f2]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-gray-700">
              We&apos;d love to hear from you. Get in touch with our team.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Phone */}
            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#f8f5f2] rounded-full flex items-center justify-center mb-4">
                <PhoneIcon className="w-6 h-6 text-[#8B4513]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Phone</h3>
              <p className="text-gray-700 mb-2">Sales: +91 9876543210</p>
              <p className="text-gray-700">Support: +91 9876543211</p>
            </div>

            {/* Email */}
            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#f8f5f2] rounded-full flex items-center justify-center mb-4">
                <MailIcon className="w-6 h-6 text-[#8B4513]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-700 mb-2">info@srijalaramtimber.com</p>
              <p className="text-gray-700">support@srijalaramtimber.com</p>
            </div>

            {/* Hours */}
            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#f8f5f2] rounded-full flex items-center justify-center mb-4">
                <ClockIcon className="w-6 h-6 text-[#8B4513]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Business Hours
              </h3>
              <p className="text-gray-700 mb-2">
                Monday - Saturday: 9:00 AM - 7:00 PM
              </p>
              <p className="text-gray-700">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form + Location */}
      <section className="py-16 bg-[#f8f5f2]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B4513] focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B4513] focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B4513] focus:border-transparent"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B4513] focus:border-transparent"
                    placeholder="Inquiry about wooden doors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B4513] focus:border-transparent"
                    placeholder="Please provide details about your requirements..."
                  ></textarea>
                </div>
                <div>
                  <Button type="submit" size="lg" className="w-full md:w-auto">
                    Send Message
                  </Button>
                </div>
              </form>
            </div>

            {/* Location */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Our Location
              </h2>
              <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm mb-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPinIcon className="w-6 h-6 text-[#8B4513] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900">
                      Sri Jalaram Timber
                    </h3>
                    <p className="text-gray-700">
                      123 Timber Street, Woodwork Industrial Area
                      <br />
                      Ahmedabad, Gujarat 380001
                      <br />
                      India
                    </p>
                  </div>
                </div>
                <div className="w-full h-72 bg-gray-200 rounded-md overflow-hidden flex items-center justify-center">
                  <p className="text-gray-500">Map will be displayed here</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Get Directions</h3>
                <p className="text-gray-700 mb-4">
                  We are located in the Woodwork Industrial Area, easily
                  accessible from the main highway. Look for the large &quot;Sri
                  Jalaram Timber&quot; sign at the entrance.
                </p>
                <p className="text-gray-700">
                  Parking is available on-site for customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-[#8B4513] text-white rounded-lg p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to transform your space?
            </h2>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Download our catalogue to explore our full range of wooden doors.
            </p>
            <Button variant="secondary">Download Catalogue</Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
