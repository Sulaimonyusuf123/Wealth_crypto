// Footer.jsx

import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import log1 from "../Components/log.png";
import google from "../Components/google.png";
import app from "../Components/app.png";

export default function Footer() {
  return (
    <footer className="text-white py-16" style={{ backgroundColor: '#00784A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Column 1 - Company Info */}
          <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img src={log1} alt="TurkeyIsBank Logo" className="w-10 h-10 object-contain brightness-0 invert" />
              <span className="text-xl font-bold text-white">TURKRYISBANK</span>
            </div>

            {/* Address */}
            <div className="space-y-2 text-sm">
              <p>264 Manon road FI 456 caron Town</p>
              <p>Office No 3457</p>
              <p>info@salem.com</p>
              <p>1-800-356-6522</p>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Facebook className="w-5 h-5 text-emerald-600" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Instagram className="w-5 h-5 text-emerald-600" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Twitter className="w-5 h-5 text-emerald-600" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                <Youtube className="w-5 h-5 text-emerald-600" />
              </a>
            </div>
          </div>

          {/* Column 2 - About us */}
          <div>
            <h3 className="text-xl font-bold mb-6">About us</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-200 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-emerald-200 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-emerald-200 transition-colors">Team</a></li>
              <li><a href="#" className="hover:text-emerald-200 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3 - Our Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-emerald-200 transition-colors">Internet Banking</a></li>
              <li><a href="#" className="hover:text-emerald-200 transition-colors">Mobile Banking</a></li>
              <li><a href="#" className="hover:text-emerald-200 transition-colors">Alista Bank Security</a></li>
              <li><a href="#" className="hover:text-emerald-200 transition-colors">Rates And Charges</a></li>
            </ul>
          </div>

          {/* Column 4 - Download App */}
          <div>
            <h3 className="text-xl font-bold mb-6">DOWNLOAD OUR APP</h3>
            <p className="text-sm mb-6">
              Tackle your Banking with our Mobile app and Make Your Life Easy.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="block">
                <img src={google} alt="Get it on Google Play" className="h-12 w-auto" />
              </a>
              <a href="#" className="block">
                <img src={app} alt="Download on the App Store" className="h-12 w-auto" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}