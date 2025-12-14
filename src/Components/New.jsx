import React from 'react';
import { Heart, Eye, ArrowRight } from 'lucide-react';
import feature1 from '../Components/Images/cars.png';
import feature2 from '../Components/Images/chargerd.png';
import feature3 from '../Components/Images/chords.png';
import feature4 from '../Components/Images/solar.png';
import camera from '../Components/Images/camera.png';
import arrow from '../Components/Images/arrow.png';

export const New = () => {
  const cars = [
    {
      id: 1,
      image: feature1,
      badge: '12',
      title: 'Tesla Model 3',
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
      badge: '08',
      title: 'Tesla Model X',
      description: '1.6 N-Connecta Auto Euro 6 5dr',
      tags: ['Promo', 'Qualified', 'Verified'],
      price: '$29,234',
      discount: '-20%',
      likes: 2000,
      views: 1245
    },
    {
      id: 3,
      image: feature3,
      badge: '16',
      title: 'Tesla Model S',
      description: '1.6 N-Connecta Auto Euro 6 5dr',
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
      title: 'Tesla Model Y',
      description: '1.6 N-Connecta Auto Euro 6 5dr',
      tags: ['Promo', 'Qualified', 'Verified'],
      price: '$29,234',
      discount: '-20%',
      likes: 2000,
      views: 1245
    }
  ];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex justify-between items-start">
            <div className="text-center lg:text-left w-full lg:w-auto">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">
                New Car
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto lg:mx-0">
                Explore the full lineup designed for speed, efficiency, and sustainability.
              </p>
            </div>
            <button className="hidden lg:flex items-center gap-2 text-gray-900 font-medium hover:text-orange-500 transition-colors group">
              <span>View All</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Car Cards with Navigation */}
        <div className="relative">
          {/* Left Navigation Arrow */}
          <button className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-12 h-12 items-center justify-center">
            <img src={arrow} alt="Previous" className="w-full h-full" />
          </button>

          {/* Right Navigation Arrow */}
          <button className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-12 h-12 items-center justify-center">
            <img src={arrow} alt="Next" className="w-full h-full rotate-180" />
          </button>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cars.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Image Container */}
                <div className="relative h-56 bg-gray-100 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-sm font-medium" style={{ backgroundColor: '#FF9A27' }}>
                    <img src={camera} alt="camera" className="w-4 h-4" />
                    {car.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {car.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {car.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {car.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                      {car.price}
                    </span>
                    <span className="text-sm text-gray-500 font-medium">{car.discount}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Heart className="w-4 h-4" />
                      <span>{car.likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4" />
                      <span>{car.views}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Button for Mobile */}
        <div className="lg:hidden text-center mt-8">
          <button className="flex items-center gap-2 text-gray-900 font-medium hover:text-orange-500 transition-colors group mx-auto">
            <span>View All</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default New;