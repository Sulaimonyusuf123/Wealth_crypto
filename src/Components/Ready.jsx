import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import newCar from '../Components/Images/NewCar.png';

export const Ready = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: "How long does delivery take?",
      answer: "Delivery timelines depend on your location and product availability. Most Tesla products ship within 3-7 business days, while vehicles may take 2-6 weeks depending on customization options."
    },
    {
      question: "Do I need an account to make a purchase?",
      answer: "Yes, you'll need to create a Tesla account to complete your purchase. This allows you to track your order, access support, and manage your Tesla products."
    },
    {
      question: "Are there warranty or return options?",
      answer: "All Tesla vehicles come with a comprehensive warranty. Products have a 30-day return policy. Contact our support team for specific warranty details on your purchase."
    },
    {
      question: "Is financing or installment payment available?",
      answer: "Yes, Tesla offers various financing options including installment payments. You can explore financing options during checkout or speak with our sales team."
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200">
        
        <div className="grid md:grid-cols-2 gap-8 p-12">
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Ready to Experience the Future?
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Shop. Invest. Grow. All on one intelligent platform.
            </p>
            <div className="flex gap-4">
              <button className=" text-white px-8 py-3 rounded font-semibold transition"style={{backgroundColor: '#603813'}}>
                Get started
              </button>
              <button className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-3 rounded font-semibold transition">
                Talk to sales
              </button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img 
              src={newCar} 
              alt="Tesla Model 3" 
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

       
        <div className="px-12 pb-12">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between py-6 text-left hover:bg-gray-50 transition"
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                  {openFaq === index ? (
                    <X className="w-6 h-6 text-gray-600 flex-shrink-0" />
                  ) : (
                    <Plus className="w-6 h-6 text-gray-600 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="pb-6 pr-12">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}