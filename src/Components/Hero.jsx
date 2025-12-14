import React from 'react';
import { Play } from 'lucide-react';
import heroImage from '../Components/Images/hero.png';
import dotImage from '../Components/Images/dot.png';

const Hero = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
     
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
      
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      
      <div className="relative z-10 min-h-screen flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        
        
        <div className="max-w-7xl w-full mx-auto text-center space-y-6 sm:space-y-8 pt-12 sm:pt-20">
         
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              EXPERIENCE THE FUTURE.
            </h1>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              OWN THE <span style={{ color: '#FF9A27' }}>INNOVATION</span>.
            </h1>
          </div>

          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-medium transition-all duration-200 hover:scale-105 w-full sm:w-auto"style={{backgroundColor: '#FF9A27'}}>
              Start Investment
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-black px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-medium transition-all duration-200 hover:scale-105 w-full sm:w-auto">
              Explore Our Models
            </button>
          </div>
        </div>

       
        <div className="max-w-7xl w-full mx-auto">
          <div className="flex flex-col space-y-6 sm:space-y-8 px-4 sm:px-0 sm:pl-24">
           
            <div className="text-white">
              <div className="text-5xl sm:text-6xl md:text-7xl font-bold leading-none">350</div>
              <div className="text-lg sm:text-xl md:text-2xl font-bold leading-none mt-1">MPH</div>
              <div className="flex items-center space-x-2 mt-2">
                <img src={dotImage} alt="dot" className="w-2 h-2 sm:w-3 sm:h-3" />
                <div className="text-xs font-medium tracking-widest">TOP SPEED</div>
              </div>
            </div>

           
            {/* <div className="inline-block w-full sm:w-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 max-w-full sm:max-w-md border-0" style={{ border: 'none' }}>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <button className="flex-shrink-0 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 sm:p-4 transition-all duration-200 hover:scale-105 focus:outline-none">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" />
                  </button>
                  
                  <p className="text-white text-xs sm:text-sm leading-relaxed">
                    Premium Tesla products, cutting-edge technology, and investment opportunities, everything you need to build the future you imagine.
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;