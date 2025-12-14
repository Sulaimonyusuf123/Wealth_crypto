import React from 'react';
import { Heart, Eye, ArrowRight } from 'lucide-react';
import feature1 from '../Components/Images/cars.png';
import feature2 from '../Components/Images/chargerd.png';
import feature3 from '../Components/Images/chords.png';
import feature4 from '../Components/Images/solar.png';
import camera from '../Components/Images/camera.png';
import arrow from '../Components/Images/arrow.png';

const Feature = () => {
  const features = [
    {
      id: 1,
      image: feature1,
      badge: '16',
      title: 'Tesla Model X',
      description: '1.6 N-Connecta Auto Euro 6 5dr',
      tags: ['Promo', 'Qualified', 'Verified'],
      price: '$29,234',
      discount: '-20%',
      likes: 2000,
      views: 1245
    },
    {
      id: 2,
      image: feature2,
      badge: '12',
      title: 'Tesla Mobile Connector',
      description: 'Portable charging kit',
      tags: ['Promo', 'Qualified', 'Verified'],
      price: '$29,234',
      discount: '-20%',
      likes: 2000,
      views: 1245
    },
    {
      id: 3,
      image: feature3,
      badge: '08',
      title: 'Tesla Power Wall Connector',
      description: 'Home EV chargers',
      tags: ['Promo', 'Qualified', 'Verified'],
      price: '$29,234',
      discount: '-20%',
      likes: 2000,
      views: 1245
    },
    {
      id: 4,
      image: feature4,
      badge: '21',
      title: 'Tesla Megapack',
      description: 'Large-scale energy storage system',
      tags: ['Promo', 'Qualified', 'Verified'],
      price: '$29,234',
      discount: '-20%',
      likes: 2000,
      views: 1245
    }
  ];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Feature Highlights
          </h2>
          <p className="text-gray-600 max-w-4xl mx-auto">
            Shop the latest Tesla vehicles and smart-tech products while managing your investments in stocks and crypto—all in one seamless platform.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="relative">
            {/* Left Arrow */}
          <button className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center">
            <img src={arrow} alt="Previous" className="w-full h-full" />
          </button>

          {/* Right Arrow */}
          <button className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rotate-180">
            <img src={arrow} alt="Next" className="w-full h-full" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-100"
              >
                {/* Image Container */}
                <div className="relative h-56 bg-gray-50">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5 rounded-lg text-white text-sm font-medium" style={{ backgroundColor: '#FF9A27' }}>
                    <img src={camera} alt="camera" className="w-4 h-4" />
                    {feature.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {feature.description}
                  </p>

                  {/* Tags */}
                  <div className="flex gap-2 mb-4">
                    {feature.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                      {feature.price}
                    </span>
                    <span className="text-sm text-gray-500">{feature.discount}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span>{feature.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{feature.views}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View More Button */}
        <div className="text-center">
          <button className="inline-flex items-center gap-2 text-gray-900 font-medium hover:gap-3 transition-all group">
            <span className="border-b-2 border-orange-500">View more deals</span>
            <ArrowRight className="w-5 h-5 text-orange-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feature;