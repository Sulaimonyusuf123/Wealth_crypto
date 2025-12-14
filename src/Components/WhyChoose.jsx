import React from 'react';
import { Play } from 'lucide-react';
import why from '../Components/Images/why.png';
import why1 from '../Components/Images/why1.png';
import why2 from '../Components/Images/why1.png';
import why3 from '../Components/Images/why1.png';
import why4 from '../Components/Images/why1.png';
import why5 from '../Components/Images/why6.png';

export const WhyChoose = () => {
  return (
    <div style={{ backgroundColor: '#FFFFFF' }}>
      {/* Top Section - Why Choose Well Wise */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Well Wise?
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto" style={{ fontFamily: 'Inter', fontSize: '18px', fontWeight: 400 }}>
              Because we deliver smart, reliable, and high-quality solutions designed to elevate your lifestyle with simplicity and trust.
            </p>
          </div>

          {/* Main Content with Car and Features - Desktop Only */}
          <div className="hidden lg:block relative mt-12">
            <div className="relative flex items-center justify-center">
              {/* Left Features */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 space-y-16 w-1/4">
                {/* Feature 1 */}
                <div className="flex items-start gap-4">
                  <div className="flex-1 text-right">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Trusted Quality & Innovation
                    </h3>
                    <p className="text-gray-600" style={{ fontFamily: 'Inter', fontSize: '16px', fontWeight: 400 }}>
                      We offer products built with cutting-edge technology, engineered for performance, durability, and long-term reliability.
                    </p>
                  </div>
                  <img src={why1} alt="Quality Icon" className="w-16 h-auto" />
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4">
                  <div className="flex-1 text-right">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Secure Payments & Fast Delivery
                    </h3>
                    <p className="text-gray-600" style={{ fontFamily: 'Inter', fontSize: '16px', fontWeight: 400 }}>
                      Your transactions are protected with advanced security, and your orders arrive quickly with real-time tracking.
                    </p>
                  </div>
                  <img src={why2} alt="Payment Icon" className="w-16 h-auto" />
                </div>
              </div>

              {/* Center Car Image */}
              <div className="w-1/2 flex justify-center">
                <img src={why} alt="Car Top View" className="w-full max-w-lg h-[700px]" />
              </div>

              {/* Right Features */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 space-y-16 w-1/4">
                {/* Feature 3 */}
                <div className="flex items-start gap-4">
                  <img src={why3} alt="Shopping Icon" className="w-16 h-auto" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Seamless Shopping Experience
                    </h3>
                    <p className="text-gray-600" style={{ fontFamily: 'Inter', fontSize: '16px', fontWeight: 400 }}>
                      From browsing to checkout, the entire process is fast, simple, and designed to give you a stress-free buying experience.
                    </p>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="flex items-start gap-4">
                  <img src={why4} alt="Support Icon" className="w-16 h-auto" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Dedicated Customer Support
                    </h3>
                    <p className="text-gray-600" style={{ fontFamily: 'Inter', fontSize: '16px', fontWeight: 400 }}>
                      Our team is always available to assist you with inquiries, product guidance, or after-purchase help.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Features Layout */}
          <div className="lg:hidden space-y-8 mt-8">
            {/* Car Image */}
            <div className="flex justify-center mb-8">
              <img src={why} alt="Car Top View" className="w-full max-w-md h-auto" />
            </div>

            {/* Feature 1 */}
            <div className="flex items-start gap-4">
              <img src={why1} alt="Quality Icon" className="w-14 h-14 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Trusted Quality & Innovation
                </h3>
                <p className="text-gray-600 text-sm">
                  We offer products built with cutting-edge technology, engineered for performance, durability, and long-term reliability.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-4">
              <img src={why2} alt="Payment Icon" className="w-14 h-14 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Secure Payments & Fast Delivery
                </h3>
                <p className="text-gray-600 text-sm">
                  Your transactions are protected with advanced security, and your orders arrive quickly with real-time tracking.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-4">
              <img src={why3} alt="Shopping Icon" className="w-14 h-14 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Seamless Shopping Experience
                </h3>
                <p className="text-gray-600 text-sm">
                  From browsing to checkout, the entire process is fast, simple, and designed to give you a stress-free buying experience.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex items-start gap-4">
              <img src={why4} alt="Support Icon" className="w-14 h-14 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Dedicated Customer Support
                </h3>
                <p className="text-gray-600 text-sm">
                  Our team is always available to assist you with inquiries, product guidance, or after-purchase help.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Video/Image */}
      <div style={{ backgroundColor: '#E5E7EB' }} className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
          {/* Left Text */}
          <div className="py-16 px-8 flex flex-col justify-center h-full max-w-7xl mx-auto w-full">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Everything you need to build your dream car.
            </h2>
            <p className="text-gray-600" style={{ fontFamily: 'Inter', fontSize: '18px', fontWeight: 400 }}>
              Because we deliver smart, reliable, and high-quality solutions designed to elevate your lifestyle with simplicity and trust.
            </p>
          </div>

          {/* Right Image/Video */}
          <div className="relative overflow-hidden h-64 lg:h-auto">
            <img src={why5} alt="City Street" className="w-full h-full object-cover" />
          </div>
        </div>
          
        {/* Play Button Overlay - Centered between text and image */}
        <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 lg:w-20 lg:h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-10">
          <Play className="w-8 h-8 lg:w-10 lg:h-10 text-orange-500 fill-orange-500 ml-1" />
        </button>
      </div>
    </div>
  );
};

export default WhyChoose;