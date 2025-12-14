import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import carImage from '../Components/Images/car.png';
import chargerImage from '../Components/Images/charger.png';
import flushImage from '../Components/Images/flush.png';

const Explore = () => {
  const [activeTab, setActiveTab] = useState('Cars & Minivan');

  const tabs = ['Cars & Minivan', 'Trucks', 'Electrified', 'Accessories'];

  const products = [
    {
      id: 1,
      title: 'Tesla Model 3',
      badge: 'Used',
      image: carImage,
      details: {
        modelYear: '2023',
        model: 'LC76',
        fuel: 'Petrol'
      },
      price: '$36,620'
    },
    {
      id: 2,
      title: 'Tesla Wall Connector',
      badge: 'Used',
      image: chargerImage,
      details: {
        modelYear: '2023',
        model: 'LC76',
        fuel: 'Battery'
      },
      price: '$36,620'
    }
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#EAEBF0' }}>
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with Lines */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex-1 h-px bg-black max-w-xs"></div>
          <h2 className="px-6 text-2xl sm:text-3xl font-bold text-black">Explore</h2>
          <div className="flex-1 h-px bg-black max-w-xs"></div>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === tab
                  ? 'text-white'
                  : 'bg-transparent text-gray-600 hover:text-gray-900'
              }`}
              style={activeTab === tab ? { backgroundColor: '#FF9A27' } : {}}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative ">
          {products.map((product) => (
            <div key={product.id} className="relative pl-32 max-w-md">
              {/* Image Section - Positioned on the left, overlapping the card */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-56 h-56 z-10">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Content Card */}
              <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-5 pl-28 h-[300px]">
                <div className="mb-2">
                  <h3 className="text-lg font-bold text-black mb-0.5">{product.title}</h3>
                  <span className="text-xs text-gray-500">{product.badge}</span>
                </div>

                {/* Product Details */}
                <div className="space-y-1 text-xs mb-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Model Year:</span>
                    <span className="text-black font-medium">{product.details.modelYear}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Model:</span>
                    <span className="text-black font-medium">{product.details.model}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fuel:</span>
                    <span className="text-black font-medium">{product.details.fuel}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="text-xl font-bold text-black mb-2">
                  {product.price}
                </div>

                {/* Order Button */}
                <button className="w-full bg-black hover:bg-gray-900 text-white py-2 px-4 rounded-full flex items-center justify-between transition-all duration-200 hover:scale-105 mt-8">
                  <span className="font-medium text-sm">Order Now</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Flush Image on the Right */}
          <div className="hidden lg:block absolute right-[-100px] top-0 h-full w-48 pointer-events-none">
            <img 
              src={flushImage} 
              alt="decoration"
              className="w-[24px] h-full object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Explore;