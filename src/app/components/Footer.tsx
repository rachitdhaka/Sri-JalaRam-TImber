import React from "react";
import Link from "next/link";
import {
  Phone as PhoneIcon,
  Mail as MailIcon,
  MapPin as MapPinIcon,
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
  Twitter as TwitterIcon,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#f8f5f2] text-gray-700 pt-12 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#8B4513]">
              Sri Jalaram Timber
            </h3>
            <p className="text-sm">
              Premium wooden doors crafted with precision and care for homes and
              offices. Quality that lasts for generations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#8B4513]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#8B4513] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-[#8B4513] transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#8B4513] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#8B4513] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/download"
                  className="hover:text-[#8B4513] transition-colors"
                >
                  Download Catalogue
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#8B4513]">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <PhoneIcon size={16} />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center gap-2">
                <MailIcon size={16} />
                <span>info@srijalaramtimber.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPinIcon size={16} className="mt-1 flex-shrink-0" />
                <span>
                  123 Timber Street, Woodwork Industrial Area, Gujarat, India
                </span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          {/* <div>
            <h3 className="text-lg font-bold mb-4 text-[#8B4513]">
              Connect With Us
            </h3>
            <div className="flex space-x-4 text-gray-600">
              <a href="#" className="hover:text-[#8B4513] transition-colors">
                <FacebookIcon size={20} />
              </a>
              <a href="#" className="hover:text-[#8B4513] transition-colors">
                <InstagramIcon size={20} />
              </a>
              <a href="#" className="hover:text-[#8B4513] transition-colors">
                <TwitterIcon size={20} />
              </a>
            </div>
          </div> */}
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm">
          <p>
            © {new Date().getFullYear()} Sri Jalaram Timber. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
