import React, { useState } from 'react';
import { Camera, Heart, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../Components/Auth/CartContext';
import bgshop from '../Components/Images/bgshop.png';
import shop1 from '../Components/Images/shop1.png';
import black from '../Components/Images/black.png';
import shop2 from '../Components/Images/hero.png';
import shop3 from '../Components/Images/black.png';
import shop4 from '../Components/Images/chord.png';
import shop5 from '../Components/Images/charger.png';
import shop6 from '../Components/Images/car.png';
import shop7 from '../Components/Images/cars.png';
import shop8 from '../Components/Images/solar.png';
import shop9 from '../Components/Images/shop7.png';
import shop10 from '../Components/Images/shop6.png';
import shop11 from '../Components/Images/shop10.png';
import shop12 from '../Components/Images/charger.png';

export const Shop = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart, addToShortlist, isInShortlist } = useCart();
  const [openSections, setOpenSections] = useState({
    category: true,
    ratings: true,
    brand: true,
    price: true,
    size: true
  });

  const [selectedCategories, setSelectedCategories] = useState(['Cybertruck', 'Starlink']);
  const [selectedRating, setSelectedRating] = useState('4.0 & up');
  const [selectedBrands, setSelectedBrands] = useState(['Model Y']);
  const [priceRange, setPriceRange] = useState(22200);
  const [sizeRange, setSizeRange] = useState(10);
  const [sortBy, setSortBy] = useState('Popularity');
  const [addedToCart, setAddedToCart] = useState(null);

  const isInDashboard = location.pathname.startsWith('/dashboard');

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const products = [
    { id: 1, name: 'Tesla Solar Panel', badge: 16, price: 29234, images: 16, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121, image: shop1, category: 'Starlink', brand: 'Model X' },
    { id: 2, name: 'Tesla Model X', badge: 12, price: 29234, images: 12, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121, image: shop2, category: 'Cars', brand: 'Model X' },
    { id: 3, name: 'Tesla Model X', badge: 8, price: 29234, images: 8, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121, image: shop3, category: 'Charging station', brand: 'Model S' },
    { id: 4, name: 'Tesla Mobile Connector', badge: 16, price: 29234, images: 16, description: 'Portable charging kits', rating: 4.5, reviews: 121, image: shop4, category: 'Starlink', brand: 'Model Y' },
    { id: 5, name: 'Tesla power wall', badge: 12, price: 8234, images: 12, description: 'Home EV chargers', rating: 4.5, reviews: 121, image: shop5, category: 'Cars', brand: 'Model Y' },
    { id: 6, name: 'Tesla Model X', badge: 8, price: 1234, images: 8, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.0, reviews: 121, image: shop6, category: 'Charging station', brand: 'Series S' },
    { id: 7, name: 'Tesla Model X', badge: 16, price: 2234, images: 16, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.5, reviews: 121, image: shop7, category: 'Megapack', brand: 'Model X' },
    { id: 8, name: 'Tesla Megapack', badge: 12, price: 29234, images: 12, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.2, reviews: 121, image: shop8, category: 'Cybertruck', brand: 'Cyber Truck' },
    { id: 9, name: 'Tesla Power wall connector', badge: 8, price: 24234, images: 8, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 3.8, reviews: 121, image: shop9, category: 'Truck', brand: 'Model S' },
    { id: 10, name: 'Starlink', badge: 16, price: 20234, images: 16, description: 'High speed wireless internet connection', rating: 4.5, reviews: 121, image: shop10, category: 'Starlink', brand: 'Model Y' },
    { id: 11, name: 'Tesla Optimus Gen 2', badge: 12, price: 89234, images: 12, description: 'AI Powered Robot Assistance', rating: 4.7, reviews: 121, image: shop11, category: 'Cybertruck', brand: 'Cyber Truck' },
    { id: 12, name: 'Tesla Power wall connector', badge: 8, price: 1234, images: 8, description: '1.6 N-Connecta Auto Euro 6 5dr', rating: 4.1, reviews: 121, image: shop12, category: 'Charging station', brand: 'Series S' }
  ];

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedRating('');
    setSelectedBrands([]);
    setPriceRange(100000);
    setSizeRange(100);
  };

  const filteredProducts = products.filter(product => {
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }

    if (selectedRating) {
      const minRating = parseFloat(selectedRating.split(' ')[0]);
      if (product.rating < minRating) {
        return false;
      }
    }

    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }

    if (product.price > priceRange) {
      return false;
    }

    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'Price: Low to High':
        return a.price - b.price;
      case 'Price: High to Low':
        return b.price - a.price;
      case 'Newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const handleProductClick = (productId) => {
    if (isInDashboard) {
      navigate(`/dashboard/prodDetials/${productId}`);
    } else {
      navigate(`/product/${productId}`);
    }
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product);
    setAddedToCart(product.id);
    setTimeout(() => setAddedToCart(null), 1500);
  };

  const handleAddToShortlist = (e, product) => {
    e.stopPropagation();
    addToShortlist(product);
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
              <button onClick={clearAllFilters} className="text-orange-500 hover:text-orange-600 text-sm font-medium">Clear All</button>
            </div>
            <div className="text-gray-600 text-sm">
              Showing <span className="font-semibold">{sortedProducts.length}</span> Result from total <span className="font-semibold">{products.length}</span>
            </div>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full lg:w-auto border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white"
            >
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
                        { name: 'Cars', count: 18 },
                        { name: 'Cybertruck', count: 12 },
                        { name: 'Starlink', count: 23 },
                        { name: 'Charging station', count: 67 },
                        { name: 'Megapack', count: 34 },
                        { name: 'Truck', count: 12 }
                      ].map((category) => (
                        <label key={category.name} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={selectedCategories.includes(category.name)}
                              onChange={() => handleCategoryChange(category.name)}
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
                      { rating: '4.5 & up', count: 1991 },
                      { rating: '4.0 & up', count: 200 },
                      { rating: '3.5 & up', count: 300 },
                      { rating: '3.0 & up', count: 500 }
                    ].map((item, idx) => (
                      <label key={idx} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded">
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="rating"
                            checked={selectedRating === item.rating}
                            onChange={() => setSelectedRating(item.rating)}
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
                        { name: 'Model X', count: 18 },
                        { name: 'Model Y', count: 12 },
                        { name: 'Cyber Truck', count: 23 },
                        { name: 'Series S', count: 67 },
                        { name: 'Model S', count: 34 }
                      ].map((brand) => (
                        <label key={brand.name} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={selectedBrands.includes(brand.name)}
                              onChange={() => handleBrandChange(brand.name)}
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
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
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
                        value={`$${priceRange.toLocaleString()}`}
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
                      value={sizeRange}
                      onChange={(e) => setSizeRange(Number(e.target.value))}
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
                        value={sizeRange}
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
                {sortedProducts.map((product, index) => (
                  <div
                    key={index}
                    onClick={() => handleProductClick(product.id)}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200 cursor-pointer"
                  >
                    <div className="relative">
                      <img
                        src={product.image}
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
                          onClick={(e) => handleAddToCart(e, product)}
                          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                            addedToCart === product.id
                              ? 'bg-green-500 text-white'
                              : 'text-white hover:bg-[#e88a1f]'
                          }`}
                          style={{ backgroundColor: addedToCart === product.id ? undefined : '#FF9A27' }}
                        >
                          {addedToCart === product.id ? '✓ Added to Cart!' : 'Add To Cart'}
                        </button>
                        <button
                          onClick={(e) => handleAddToShortlist(e, product)}
                          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                            isInShortlist(product.id)
                              ? 'bg-pink-500 text-white'
                              : 'border border-gray-300 hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          {isInShortlist(product.id) ? '✓ Shortlisted' : 'Add Shortlist'}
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
};