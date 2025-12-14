import React, { useState } from 'react';
import bit from '../Components/Images/btc.png';
import eth from '../Components/Images/eth.png';
import tet from '../Components/Images/tet.png';
import bnb from '../Components/Images/bnb.png';

export const Crypto = () => {
  const [activeTab, setActiveTab] = useState('Crypto');

  const tabs = ['Crypto', 'DeFi', 'BSC', 'NFT', 'Metaverse', 'Polkadot', 'Solana', 'Opensea', 'Makersplace'];

  const cryptoData = [
    {
      id: 1,
      icon: bit,
      name: 'Bitcoin',
      symbol: 'BTC/USD',
      price: 'USD 46,168.95',
      volume: '36,641.20',
      change: '-0.79%',
      isPositive: false
    },
    {
      id: 2,
      icon: eth,
      name: 'Ethereum',
      symbol: 'ETH/USD',
      price: 'USD $3,480.04',
      volume: '36,641.20',
      change: '+10.55%',
      isPositive: true
    },
    {
      id: 3,
      icon: tet,
      name: 'Tether',
      symbol: 'USDT/USD',
      price: 'USD 1.00',
      volume: '36,641.20',
      change: '-0.01%',
      isPositive: false
    },
    {
      id: 4,
      icon: bnb,
      name: 'BNB',
      symbol: 'BNB/USD',
      price: 'USD 443.56',
      volume: '36,641.20',
      change: '-1.24%',
      isPositive: false
    }
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F5F6F7' }}>
      <div className="max-w-7xl mx-auto">

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          <div className="flex gap-3 p-6 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full font-medium whitespace-nowrap transition-colors ${activeTab === tab
                    ? 'text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                style={activeTab === tab ? { backgroundColor: '#603813' } : {}}
              >
                {tab}
              </button>
            ))}
          </div>


          <div className="border-t border-gray-200"></div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
            {cryptoData.map((crypto) => (
              <div
                key={crypto.id}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow"
              >

                <div className="flex items-center gap-3 mb-4">
                  <img src={crypto.icon} alt={crypto.name} className="w-10 h-10" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{crypto.name}</h3>
                    <p className="text-sm text-gray-500">{crypto.symbol}</p>
                  </div>
                </div>


                <div className="mb-3">
                  <p className="text-2xl font-bold text-gray-900">{crypto.price}</p>
                </div>


                <div className="flex items-center gap-2">
                  <span className="text-gray-600">{crypto.volume}</span>
                  <span
                    className="px-3 py-1 rounded-full text-sm font-medium text-white"
                    style={{ backgroundColor: crypto.isPositive ? '#58BD7D' : '#D33535' }}
                  >
                    {crypto.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

         
          <div className="flex justify-center gap-2 pb-6">
            <div className="w-12 h-1 rounded-full" style={{ backgroundColor: '#FB923C' }}></div>
            <div className="w-3 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-1 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-1 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Crypto;