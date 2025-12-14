import React from 'react';
import { Heart, Eye, ArrowRight } from 'lucide-react';
import sales from '../Components/Images/sales.png';

export const Sales = () => {
  return (
    <div className="py-16 px-4" style={{ backgroundColor: '#F5F6F7' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 relative">
          <div className="flex items-center justify-center gap-8">
            <div className="h-px bg-gray-300 w-32 md:w-64"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800">Hot Sale</h2>
            <div className="h-px bg-gray-300 w-32 md:w-64"></div>
          </div>
        </div>

        {/* Sale Container */}
        <div className="relative rounded-2xl overflow-visible lg:h-[454px] max-w-[924px] mx-auto">
          {/* Background Image */}
          <img 
            src={sales} 
            alt="Starlink Hot Sale" 
            className="hidden lg:block w-full h-full object-cover rounded-2xl lg:ml-48"
            style={{ width: '924px', height: '454px' }}
          />

          {/* Overlay Promo Card - exact dimensions: 580x313 on desktop */}
          <div className="relative lg:absolute lg:top-1/2 lg:-translate-y-1/2 bg-white rounded-3xl shadow-xl p-8 md:p-12 flex flex-col justify-between lg:left-[-30px] lg:w-[580px] lg:h-[313px]">
            {/* Promo Badge */}
            <div>
              <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
                Promo
              </span>

              {/* Heading */}
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-800 mb-6 leading-tight">
                Stay Online, Anywhere on Earth. Starlink Hot Deals!
              </h3>

              {/* Pricing */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl md:text-5xl font-bold text-slate-800">500$</span>
                <span className="text-3xl md:text-4xl font-bold text-red-500 line-through">1500$</span>
              </div>
            </div>

            {/* Engagement Stats & CTA */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-600 font-medium">2000</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-600 font-medium">1245</span>
                </div>
              </div>
              <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                View Detail
              </button>
            </div>
          </div>
        </div>

        {/* View More Deals Link */}
        <div className="text-center mt-8">
          <button className="inline-flex items-center gap-2 text-lg font-semibold text-slate-800 hover:text-orange-600 transition-colors group">
            View more deals 
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sales;