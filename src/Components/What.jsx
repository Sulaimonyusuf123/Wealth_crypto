import React from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import what1 from '../Components/Images/what1.png';

export const What = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Leo',
      role: 'Lead Designer',
      image: what1,
      rating: 4,
      title: 'It was a very good experience',
      review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.',
      isCenter: false
    },
    {
      id: 2,
      name: 'Leo',
      role: 'Lead Designer',
      image: what1,
      rating: 4,
      title: 'It was a very good experience',
      review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim arcu. Elementum felis magna pretium in tincidunt. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.',
      isCenter: true
    },
    {
      id: 3,
      name: 'Leo',
      role: 'Lead Designer',
      image: what1,
      rating: 4,
      title: 'It was a very good experience',
      review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu.',
      isCenter: false
    }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${index < rating ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            What Our Clients Say About Us
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 items-center">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow ${
                testimonial.isCenter ? 'p-8' : 'p-6 scale-90'
              }`}
            >
              {/* Profile Section */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className={`rounded-full object-cover ${
                    testimonial.isCenter ? 'w-16 h-16' : 'w-12 h-12'
                  }`}
                />
                <div className="flex-1">
                  <h3 className={`font-bold text-gray-900 ${
                    testimonial.isCenter ? 'text-lg' : 'text-base'
                  }`}>
                    {testimonial.name}
                  </h3>
                  <p className={`text-gray-600 ${
                    testimonial.isCenter ? 'text-sm' : 'text-xs'
                  }`}>
                    {testimonial.role}
                  </p>
                </div>
                <div className="flex gap-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              {/* Review Title */}
              <h4 className={`font-bold text-gray-900 mb-4 ${
                testimonial.isCenter ? 'text-xl' : 'text-base'
              }`}>
                {testimonial.title}
              </h4>

              {/* Review Text */}
              <p className={`text-gray-600 leading-relaxed ${
                testimonial.isCenter ? 'text-base' : 'text-sm'
              }`}>
                {testimonial.review}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          {/* Left Arrow */}
          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {[...Array(6)].map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === 0 ? 'bg-gray-800' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Right Arrow */}
          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default What;