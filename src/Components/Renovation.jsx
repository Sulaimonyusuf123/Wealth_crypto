import React, { useState, useEffect } from 'react';
import { Zap, Battery, Code } from 'lucide-react';
import tesla1 from '../Components/Images/tesla1.png';
import tesla2 from '../Components/Images/tesla2.png';
import tesla3 from '../Components/Images/tesla3.png';
import tesla4 from '../Components/Images/tesla4.png';

export default function CarRevolutionNews() {
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [konami, setKonami] = useState([]);
  const [cybertruckRotate, setCybertruckRotate] = useState(0);

  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

  useEffect(() => {
    const handleKeyDown = (e) => {
      const newKonami = [...konami, e.key].slice(-10);
      setKonami(newKonami);
      
      if (JSON.stringify(newKonami) === JSON.stringify(konamiCode)) {
        activateEasterEgg();
        setKonami([]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konami]);

  const handleCybertruckClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    setCybertruckRotate(cybertruckRotate + 15);

    if (newCount === 5) {
      activateEasterEgg();
    }
  };

  const activateEasterEgg = () => {
    setShowEasterEgg(true);
    setTimeout(() => setShowEasterEgg(false), 8000);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <header className="text-center">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-gray-900">Car Revolution in news</h1>
        </div>
      </header>

      
      <main className="max-w-6xl mx-auto px-4 py-8">
        <article className="overflow-hidden mb-8">
          <div className="md:flex">
            <div className="md:w-1/2 relative cursor-pointer" onClick={handleCybertruckClick}>
              <img 
                src={tesla1}
                alt="Tesla Cybertruck"
                className="w-full h-full object-cover transition-transform duration-300 "
                style={{ transform: `rotate(${cybertruckRotate}deg)` }}
              />
              {clickCount > 0 && clickCount < 5 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-70 text-white px-4 py-2 rounded text-xs">
                  🤔 Click {5 - clickCount} more times...
                </div>
              )}
            </div>
            <div className="md:w-1/2 p-8">
              <p className="text-sm text-gray-500 mb-2">SEP 14, 2025</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Software & Features: Upgrades & Changes
              </h2>
              <p className="text-gray-700 mb-4">
                Some Cybertruck owners have recently received the software update FSD v14.1.7, which brings new improvements to full self-driving functionality. <a href="#" className="text-blue-600 underline">Tesla Oracle</a>
              </p>
              <p className="text-gray-700 mb-6">
                Meanwhile, the idea of a removable "range-extender" battery pack (announced earlier) — which was meant to boost driving range — has been officially cancelled by the company. Refunds are reportedly being issued to those who reserved it.
              </p>
              <button className="flex items-center text-gray-900 font-semibold hover:text-gray-600 border-b-2 border-red-500 pb-1">
                View more 
                <span className="ml-2">→</span>
              </button>
            </div>
          </div>
        </article>

       
        <div className="grid md:grid-cols-3 gap-6">
         
          <article className="overflow-hidden">
            <img 
              src={tesla2}
              alt="Tesla Model Y"
              className="w-full h-48 object-cover"
            />
            <div className="p-6  ml-[-25px]">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                2024 Tesla Model Y Hardbody Edition Starts at $42,095
              </h3>
              <p className="text-sm text-gray-500">SEP 14, 2025</p>
            </div>
          </article>

         
          <article className="overflow-hidden">
            <img 
              src={tesla3}
              alt="Android Auto Display"
              className="w-full h-48 object-cover"
            />
            <div className="p-6  ml-[-25px]">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Tesla powered Android Auto Adds Zoom, Amazon Prime Video Compatibility
              </h3>
              <p className="text-sm text-gray-500">SEP 14, 2025</p>
            </div>
          </article>

          
          <article className="overflow-hidden">
            <img 
              src={tesla4}
              alt="Tesla Supercharger Station"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 ml-[-25px]">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Tesla charging station near me
              </h3>
              <p className="text-sm text-gray-500">SEP 14, 2025</p>
            </div>
          </article>
        </div>
      </main>

      
      {showEasterEgg && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-90 z-50">
          <div className="text-center">
            <Zap className="w-32 h-32 text-yellow-400 mx-auto mb-4 animate-pulse" />
            <h2 className="text-4xl font-bold text-white mb-2">🎉 Easter Egg Activated! 🎉</h2>
            <p className="text-xl text-gray-300">You found the secret feature!</p>
          </div>
        </div>
      )}
    </div>
  );
}