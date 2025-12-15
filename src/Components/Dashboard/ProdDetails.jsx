import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, Eye, Plus, Minus, Star, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useCart } from '../Auth/CartContext'; // Add this import
import black from '../Images/black.png';
import circle from '../Images/circle.png';
import details1 from '../Images/details1.png';
import details2 from '../Images/details2.png';
import details3 from '../Images/details3.png';
import details4 from '../Images/cars.png';

export const ProdDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToShortlist, isInShortlist } = useCart(); // Add this
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('black');
  const [activeReviewFilter, setActiveReviewFilter] = useState('all');
  const [addedToCart, setAddedToCart] = useState(false); // Add this

  const product = {
    id: id,
    name: 'Tesla Model X',
    seller: 'John Lewis ANYDAY',
    price: 22628.00,
    originalPrice: 400.00,
    discount: '-20%',
    soldCount: 1238,
    rating: 4.5,
    review: 121,
    description: 'Experience the future of driving with the Tesla Model X, a premium all-electric SUV designed for performance, comfort, and advanced technology. Featuring Autopilot capabilities, Falcon Wing doors, and a spacious cabin that seats up to seven, the Model X delivers unmatched versatility for families and explorers.',
    image: black, // Add this for cart
    colors: [
      { name: 'Royal Brown', value: 'black', hex: '#1a1a1a' },
      { name: 'Silver', value: 'silver', hex: '#c0c0c0' },
      { name: 'Blue', value: 'blue', hex: '#4a90e2' },
      { name: 'Red', value: 'red', hex: '#e74c3c' }
    ],
    relatedProducts: [
      { id: 1, name: 'Tesla Model X', price: 29234, rating: 4.5, sold: 1234, badges: ['Promo', 'Qualified', 'Verified'], image: details1 },
      { id: 2, name: 'Tesla Model X', price: 29234, rating: 4.5, sold: 1234, badges: ['Promo', 'Qualified', 'Verified'], image: details2 },
      { id: 3, name: 'Tesla Model X', price: 29234, rating: 4.5, sold: 1234, badges: ['Promo', 'Qualified', 'Verified'], image: details3 },
      { id: 4, name: '2024 Mercedes-Benz CLE', price: 29234, rating: 4.5, sold: 1245, badges: ['Promo', 'Qualified', 'Verified'], image: details4 }
    ],
    reviews: [
      { id: 1, author: 'Darrell Steward', rating: 5, comment: 'This is amazing product I have.', date: 'July 6, 2020 03:29 PM', likes: 128 },
      { id: 2, author: 'Darlene Robertson', rating: 5, comment: 'This is amazing product I have.', date: 'July 2, 2020 1:04 PM', likes: 82 },
      { id: 3, author: 'Kathryn Murphy', rating: 5, comment: 'This is amazing product I have.', date: 'June 26, 2020 10:11 AM', likes: 9 },
      { id: 4, author: 'Ronald Richards', rating: 4, comment: 'This is amazing product I have.', date: 'July 6, 2020 10:21 PM', likes: 124 }
    ],
    ratingBreakdown: {
      5: 282,
      4: 38,
      3: 4,
      2: 0,
      1: 0
    }
  };

  const handleQuantityChange = (type) => {
    if (type === 'increase') {
      setQuantity(prev => prev + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = () => {
    // Create product object with quantity
    const productWithQuantity = {
      ...product,
      quantity: quantity
    };
    addToCart(productWithQuantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleCheckoutNow = () => {
    // Add to cart first, then navigate
    const productWithQuantity = {
      ...product,
      quantity: quantity
    };
    addToCart(productWithQuantity);
    navigate('/dashboard/checkout');
  };

  const handleAddToShortlist = () => {
    addToShortlist(product);
  };

  const handleProductClick = (productId) => {
    navigate(`/dashboard/prodDetials/${productId}`);
  };

  const totalReviews = Object.values(product.ratingBreakdown).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-sm text-gray-500">
          <Link to="/dashboard" className="hover:text-gray-700">Dashboard</Link>
          <span className="mx-2">/</span>
          <Link to="/dashboard/shops" className="hover:text-gray-700">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">Model X</span>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div>
             <div className="relative bg-gray-100 rounded-lg overflow-hidden mb-4 p-6">
  <img src={black} alt={product.name} className="w-full h-96 object-contain" />
  <button 
    onClick={handleAddToShortlist}
    className={`absolute top-4 right-4 p-2 rounded-lg shadow transition-colors ${
      isInShortlist(product.id) 
        ? 'bg-pink-500 text-white' 
        : 'bg-white hover:bg-gray-50'
    }`}
  >
    <Heart className={`w-5 h-5 ${isInShortlist(product.id) ? 'fill-current' : ''}`} />
  </button>
  <button className="absolute top-16 right-4 bg-white p-2 rounded-lg shadow hover:bg-gray-50">
    <Eye className="w-5 h-5" />
  </button>
</div>


              
            </div>

            {/* Product Info */}
            <div>
              <p className="text-sm text-gray-500 mb-2">{product.seller}</p>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold">${product.price.toLocaleString()}</span>
                <span className="text-gray-400 line-through">${product.originalPrice}</span>
                <span className="flex items-center gap-2">
                  <span className="text-yellow-500 text-lg">★</span>
                  <span className="font-semibold">{product.rating}</span>
                </span>
                <span className="text-gray-500">{product.soldCount} Sold</span>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Description:</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
              </div>

              {/* Color Selection */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Color: <span className="font-normal text-gray-700">Royal Brown</span></h3>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setSelectedColor(color.value)}
                      className={`w-12 h-12 rounded-lg border-2 transition-all ${
                        selectedColor === color.value ? 'border-orange-500 scale-110' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Quantity: <span className="font-normal">{quantity}</span></h3>
                  <button className="text-sm text-blue-600 hover:underline">View Size Chart</button>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleQuantityChange('decrease')}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    value={quantity}
                    readOnly
                    className="w-16 h-10 text-center border border-gray-300 rounded-lg"
                  />
                  <button
                    onClick={() => handleQuantityChange('increase')}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                    addedToCart
                      ? 'bg-green-500 text-white'
                      : 'bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {addedToCart ? '✓ Added to Cart!' : 'Add To Cart'}
                </button>
                <button 
                  onClick={handleCheckoutNow}
                  className="flex-1 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors" 
                  style={{backgroundColor: '#FF9A27'}}
                >
                  Checkout Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Rest of your code remains the same... */}

       
        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Related Product</h2>
            <button onClick={() => navigate('/dashboard/shop')} className="text-blue-600 hover:underline text-sm">View All</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {product.relatedProducts.map((item) => (
              <div 
                key={item.id} 
                onClick={() => handleProductClick(item.id)}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="relative">
                  <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
                  <span className="absolute top-2 left-2 bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs">16</span>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-gray-500 mb-2">1.6 N-Connecta Auto Euro 6 5dr</p>
                  <div className="flex gap-1 mb-2 flex-wrap">
                    {item.badges.map((badge, idx) => (
                      <span key={idx} className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">{badge}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold">${item.price.toLocaleString()}</span>
                    <span className="text-orange-500 text-sm">-20%</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> 2000</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {item.sold}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

       
        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-6">Product Reviews</h2>
          
          <div className="grid md:grid-cols-12 gap-8">
           
            <div className="md:col-span-3 space-y-6">
            
              <div>
                <h3 className="font-bold mb-4">Reviews Filter</h3>
                <div className="border-b pb-4 mb-4">
                  <h4 className="font-semibold mb-3 text-sm">Rating</h4>
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer text-sm">
                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{rating}</span>
                      </label>
                    ))}
                  </div>
                </div>

               
                <div>
                  <h4 className="font-semibold mb-3 text-sm">Review Topics</h4>
                  <div className="space-y-2">
                    {['Product Quality', 'Seller Services', 'Product Price', 'Shipment', 'Match with Description'].map((topic) => (
                      <label key={topic} className="flex items-center gap-2 cursor-pointer text-sm">
                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                        <span className="text-gray-700">{topic}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            
            <div className="md:col-span-9">
            
              <div className="flex items-start gap-8 mb-8 pb-8 border-b">
                <div className="text-center">
                  <div className="relative w-32 h-32 mb-4">
                    <img src={circle} alt="Rating" className="w-full h-full" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="flex text-yellow-400 mt-12">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">from 1,25k reviews</p>
                </div>
                
                <div className="flex-1">
                  {[5, 4, 3, 2, 1].map((rating) => {
                    const count = product.ratingBreakdown[rating];
                    const percentage = (count / totalReviews) * 100;
                    
                    return (
                      <div key={rating} className="flex items-center gap-4 mb-3">
                        <span className="text-sm w-8 font-medium">{rating}.0</span>
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-orange-400 h-2 rounded-full transition-all" 
                            style={{ width: `${percentage}%` }} 
                          />
                        </div>
                        <span className="text-sm text-gray-500 w-12 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

             
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-4">Review Lists</h3>
                <div className="flex gap-2 flex-wrap">
                  <button 
                    onClick={() => setActiveReviewFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeReviewFilter === 'all' 
                        ? 'bg-gray-900 text-white' 
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    All Reviews
                  </button>
                  <button 
                    onClick={() => setActiveReviewFilter('photo')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeReviewFilter === 'photo' 
                        ? 'bg-gray-900 text-white' 
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    With Photo & Video
                  </button>
                  <button 
                    onClick={() => setActiveReviewFilter('description')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeReviewFilter === 'description' 
                        ? 'bg-gray-900 text-white' 
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    With Description
                  </button>
                </div>
              </div>

            
              <div className="space-y-6">
                {product.reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b last:border-b-0">
                    <div className="flex text-yellow-400 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : ''}`} />
                      ))}
                    </div>
                    <p className="text-gray-800 mb-2 font-medium">{review.comment}</p>
                    <p className="text-sm text-gray-500 mb-3">{review.date}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-semibold text-white">
                          {review.author.charAt(0)}
                        </div>
                        <span className="font-semibold text-sm">{review.author}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                          <ThumbsUp className="w-4 h-4" /> {review.likes}
                        </button>
                        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                          <ThumbsDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

             
              <div className="flex items-center justify-center gap-2 mt-8">
                <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50">1</button>
                <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50">2</button>
                <span className="px-2">...</span>
                <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50">14</button>
                <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50">→</button>
              </div>
            </div>
          </div>

          
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Popular this week</h2>
              <button onClick={() => navigate('/dashboard/shop')} className="text-blue-600 hover:underline text-sm">View All</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {product.relatedProducts.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => handleProductClick(item.id)}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="relative">
                    <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
                    <span className="absolute top-2 left-2 bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs">16</span>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                    <p className="text-xs text-gray-500 mb-2">1.6 N-Connecta Auto Euro 6 5dr</p>
                    <div className="flex gap-1 mb-2 flex-wrap">
                      {item.badges.map((badge, idx) => (
                        <span key={idx} className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">{badge}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">${item.price.toLocaleString()}</span>
                      <span className="text-orange-500 text-sm">-20%</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                      <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> 2000</span>
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {item.sold}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};