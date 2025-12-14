import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import appStore from '../Components/Images/app.png';
import googlePlay from '../Components/Images/Google.png';

export const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    console.log('Email submitted:', email);
    setEmail('');
  };

  return (
    <footer className="text-white" style={{backgroundColor: '#603813'}}>
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
         
          <div className="md:col-span-1">
            <p className="text-sm mb-6 text-orange-100">
              All Tesla trademarks are the property of Tesla Inc.
            </p>
            
            <div className="flex gap-3 mb-6">
              <img 
                src={appStore} 
                alt="Download on App Store" 
                className="h-10 cursor-pointer hover:opacity-80 transition"
              />
              <img 
                src={googlePlay} 
                alt="Get it on Google Play" 
                className="h-10 cursor-pointer hover:opacity-80 transition"
              />
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                onClick={handleSubmit}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-2 rounded font-semibold transition"
              >
                Send
              </button>
            </div>
          </div>

         
          <div>
            <h3 className="text-xl font-semibold mb-6">Menu</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Shop
                </a>
              </li>
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Top Deals
                </a>
              </li>
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Investment
                </a>
              </li>
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Services
                </a>
              </li>
            </ul>
          </div>

         
          <div>
            <h3 className="text-xl font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="text-orange-100 hover:text-white transition">
                  Legal
                </a>
              </li>
            </ul>
          </div>

         
          <div>
            <h3 className="text-xl font-semibold mb-6">Connect with social</h3>
            <div className="grid grid-cols-3 gap-3">
              <a 
                href="#" 
                className="bg-white text-orange-900 p-3 rounded hover:bg-gray-100 transition flex items-center justify-center"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="bg-white text-orange-900 p-3 rounded hover:bg-gray-100 transition flex items-center justify-center"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="bg-white text-orange-900 p-3 rounded hover:bg-gray-100 transition flex items-center justify-center"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="bg-white text-orange-900 p-3 rounded hover:bg-gray-100 transition flex items-center justify-center"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="bg-white text-orange-900 p-3 rounded hover:bg-gray-100 transition flex items-center justify-center"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

       
        <div className="border-t border-orange-800 mt-12 pt-8">
          <p className="text-sm text-orange-100">
            Copyright © 2025 Wealth Wise
          </p>
        </div>
      </div>
    </footer>
  );
}