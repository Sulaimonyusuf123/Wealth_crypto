import React, { useState } from 'react';
import { Camera, Heart, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import bgshop from '../Images/bgshop.png';
import black from '../Images/black.png';

export const Shops = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openSections, setOpenSections] = useState({
    category: true,
    ratings: true,
    brand: true,
    price: true,
    size: true
  });


  const isInDashboard = location.pathname.startsWith('/dashboard');

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const products = [
    { id: 1, name: 'Tesla Solar Panel', badge: 16, price: 29234, images: 16, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 2, name: 'Tesla Model X', badge: 12, price: 29234, images: 12, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 3, name: 'Tesla Power wall connector', badge: 8, price: 29234, images: 8, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 4, name: 'Tesla Solar Panel', badge: 16, price: 29234, images: 16, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 5, name: 'Tesla Model X', badge: 12, price: 89234, images: 12, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 6, name: 'Tesla Power wall connector', badge: 8, price: 1234, images: 8, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 7, name: 'Tesla Solar Panel', badge: 16, price: 29234, images: 16, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 8, name: 'Tesla Model X', badge: 12, price: 29234, images: 12, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 9, name: 'Tesla Power wall connector', badge: 8, price: 29234, images: 8, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 10, name: 'Tesla Solar Panel', badge: 16, price: 29234, images: 16, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 11, name: 'Tesla Model X', badge: 12, price: 89234, images: 12, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 },
    { id: 12, name: 'Tesla Power wall connector', badge: 8, price: 1234, images: 8, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121 }
  ];


  const handleProductClick = (productId) => {
    if (isInDashboard) {

      navigate(`/dashboard/prodDetials/${productId}`);
    } else {

      navigate(`/product/${productId}`);
    }
  };

  return (
    <div className="min-h-screen bg-white">

      <div
        className="relative bg-cover bg-center bg-no-repeat pt-20 lg:pt-32 pb-8"
        style={{ backgroundImage: `url(${bgshop})` }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">

            <div className="text-black text-center md:text-left">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Grab upto 50% Off On<br />Selected Product
              </h1>
              <button className="bg-black hover:bg-gray-900 text-white px-8 py-3 rounded-full text-base font-medium transition-all duration-200 hover:scale-105">
                Buy Now
              </button>
            </div>


            <div className="flex justify-center md:justify-end items-center">
              <img
                src={black}
                alt="Tesla Model"
                className="w-full max-w-sm md:max-w-lg lg:max-w-xl object-contain"
              />
            </div>
          </div>
        </div>
      </div>


      <div className="bg-gray-50 min-h-screen px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col lg:flex-row lg:flex-wrap justify-between items-start lg:items-center mb-8 gap-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-bold">Filters</h2>
              <button className="text-orange-500 hover:text-orange-600 text-sm font-medium">Clear All</button>
            </div>
            <div className="text-gray-600 text-sm">
              Showing <span className="font-semibold">12</span> Result from total <span className="font-semibold">230</span>
            </div>
            <select className="w-full lg:w-auto border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white">
              <option>Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">

            <div className="lg:col-span-1 space-y-4">

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => toggleSection('category')}>
                  <h3 className="font-bold text-base">Category</h3>
                  {openSections.category ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </div>
                {openSections.category && (
                  <>
                    <div className="space-y-3">
                      {[
                        { name: 'Cars', count: 18, checked: false },
                        { name: 'Cybertruck', count: 12, checked: true },
                        { name: 'Starlink', count: 23, checked: true },
                        { name: 'Charging station', count: 67, checked: false },
                        { name: 'Megapack', count: 34, checked: false },
                        { name: 'Truck', count: 12, checked: false }
                      ].map((category) => (
                        <label key={category.name} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              defaultChecked={category.checked}
                              className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
                            />
                            <span className="text-gray-700 text-sm">{category.name}</span>
                          </div>
                          <span className="text-gray-400 text-sm">({category.count})</span>
                        </label>
                      ))}
                    </div>
                    <button className="text-orange-500 hover:text-orange-600 text-sm mt-4 font-medium">Show more</button>
                  </>
                )}
              </div>


              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => toggleSection('ratings')}>
                  <h3 className="font-bold text-base">Ratings</h3>
                  {openSections.ratings ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </div>
                {openSections.ratings && (
                  <div className="space-y-3">
                    {[
                      { rating: '4.5 & up', count: 1991, checked: false },
                      { rating: '4.0 & up', count: 200, checked: true },
                      { rating: '3.5 & up', count: 300, checked: false },
                      { rating: '3.0 & up', count: 500, checked: false }
                    ].map((item, idx) => (
                      <label key={idx} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded">
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="rating"
                            defaultChecked={item.checked}
                            className="w-4 h-4 border-gray-300 text-black focus:ring-black"
                          />
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className="text-yellow-400 text-xs">★</span>
                            ))}
                            <span className="text-gray-700 text-sm ml-2">{item.rating}</span>
                          </div>
                        </div>
                        <span className="text-gray-400 text-sm">({item.count})</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>


              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => toggleSection('brand')}>
                  <h3 className="font-bold text-base">Brand</h3>
                  {openSections.brand ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </div>
                {openSections.brand && (
                  <>
                    <div className="space-y-3">
                      {[
                        { name: 'Model X', count: 18, checked: false },
                        { name: 'Model Y', count: 12, checked: true },
                        { name: 'Cyber Truck', count: 23, checked: false },
                        { name: 'Series S', count: 67, checked: false },
                        { name: 'Model S', count: 34, checked: false }
                      ].map((brand) => (
                        <label key={brand.name} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              defaultChecked={brand.checked}
                              className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
                            />
                            <span className="text-gray-700 text-sm">{brand.name}</span>
                          </div>
                          <span className="text-gray-400 text-sm">({brand.count})</span>
                        </label>
                      ))}
                    </div>
                    <button className="text-orange-500 hover:text-orange-600 text-sm mt-4 font-medium">Show more</button>
                  </>
                )}
              </div>


              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => toggleSection('price')}>
                  <h3 className="font-bold text-base">Price</h3>
                  {openSections.price ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </div>
                {openSections.price && (
                  <div>
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      defaultValue="22200"
                      className="w-full mb-4"
                    />
                    <div className="flex items-center gap-4">
                      <input
                        type="text"
                        value="0"
                        readOnly
                        className="w-20 border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <span className="text-gray-400">-</span>
                      <input
                        type="text"
                        value="$22,200"
                        readOnly
                        className="w-24 border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>


              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => toggleSection('size')}>
                  <h3 className="font-bold text-base">Size</h3>
                  {openSections.size ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </div>
                {openSections.size && (
                  <div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      defaultValue="10"
                      className="w-full mb-4"
                    />
                    <div className="flex items-center gap-4">
                      <input
                        type="text"
                        value="5"
                        readOnly
                        className="w-16 border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <span className="text-gray-400">-</span>
                      <input
                        type="text"
                        value="10"
                        readOnly
                        className="w-16 border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>


            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product, index) => (
                  <div
                    key={index}
                    onClick={() => handleProductClick(product.id)}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200 cursor-pointer"
                  >
                    <div className="relative">
                      <img
                        src={black}
                        alt={product.name}
                        className="w-full h-48 object-cover bg-gray-100"
                      />
                      <span className="absolute top-3 left-3 bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
                        <Camera className="w-3 h-3" />
                        {product.images}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-base mb-1">{product.name}</h3>
                      <p className="text-gray-500 text-xs mb-2">{product.description}</p>

                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">Promo</span>
                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-medium">Qualified</span>
                        <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs font-medium">Verified</span>
                      </div>

                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-xl font-bold">${product.price.toLocaleString()}</span>
                        <span className="text-orange-500 text-sm font-medium">-20%</span>
                      </div>

                      <div className="flex items-center gap-4 text-gray-500 text-xs mb-3">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" /> 2000
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> 1245
                        </span>
                      </div>


                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-yellow-400 text-sm">★</span>
                          ))}
                        </div>
                        <span className="text-gray-600 text-xs">({product.reviews})</span>
                      </div>


                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            alert('Added to cart!');
                          }}
                          className="flex-1 text-white py-2 rounded-lg text-sm font-medium transition-colors" style={{ backgroundColor: '#FF9A27' }}
                        >
                          Add To Cart
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            alert('Added to shortlist!');
                          }}
                          className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          Add Shortlist
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}