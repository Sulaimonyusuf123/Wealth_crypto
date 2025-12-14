import React, { useState } from 'react';
import { Search, Star } from 'lucide-react';
import bit from '../Components/Images/btc.png';
import eth from '../Components/Images/eth.png';
import tet from '../Components/Images/tet.png';
import bnb from '../Components/Images/bnb.png';
import sol from '../Components/Images/btc.png';
import xrp from '../Components/Images/eth.png';
import ada from '../Components/Images/tet.png';
import avax from '../Components/Images/eth.png';
import chart from '../Components/Images/Chart.png';

export const Market = () => {
  const [activeTab, setActiveTab] = useState('View All');

  const tabs = ['View All', 'Metaverse', 'Entertainment', 'Energy', 'NFT', 'Gaming', 'Music'];

  const marketData = [
    {
      id: 1,
      rank: 1,
      icon: bit,
      name: 'Bitcoin',
      symbol: 'BTC',
      price: '$56,623.54',
      change24h: '+1.45%',
      isPositive: true,
      marketCap: '$880,423,640,582',
      chart: chart,
      isFavorite: false
    },
    {
      id: 2,
      rank: 2,
      icon: eth,
      name: 'Ethereum',
      symbol: 'ETH',
      price: '$56,623.54',
      change24h: '-5.12%',
      isPositive: false,
      marketCap: '$880,423,640,582',
      chart: chart,
      isFavorite: true
    },
    {
      id: 3,
      rank: 3,
      icon: bnb,
      name: 'Binance',
      symbol: 'BNB',
      price: '$56,623.54',
      change24h: '-3.75%',
      isPositive: false,
      marketCap: '$880,423,640,582',
      chart: chart,
      isFavorite: false
    },
    {
      id: 4,
      rank: 4,
      icon: tet,
      name: 'Tether',
      symbol: 'USDT',
      price: '$56,623.54',
      change24h: '+1.45%',
      isPositive: true,
      marketCap: '$880,423,640,582',
      chart: chart,
      isFavorite: false
    },
    {
      id: 5,
      rank: 5,
      icon: sol,
      name: 'Solana',
      symbol: 'SOL',
      price: '$56,623.54',
      change24h: '+1.45%',
      isPositive: true,
      marketCap: '$880,423,640,582',
      chart: chart,
      isFavorite: false
    },
    {
      id: 6,
      rank: 6,
      icon: xrp,
      name: 'XRP',
      symbol: 'XRP',
      price: '$56,623.54',
      change24h: '-2.22%',
      isPositive: false,
      marketCap: '$880,423,640,582',
      chart: chart,
      isFavorite: false
    },
    {
      id: 7,
      rank: 7,
      icon: ada,
      name: 'Cardano',
      symbol: 'ADA',
      price: '$56,623.54',
      change24h: '+0.8%',
      isPositive: true,
      marketCap: '$880,423,640,582',
      chart: chart,
      isFavorite: false
    },
    {
      id: 8,
      rank: 8,
      icon: avax,
      name: 'Avalanche',
      symbol: 'AVAX',
      price: '$56,623.54',
      change24h: '+1.45%',
      isPositive: true,
      marketCap: '$880,423,640,582',
      chart: chart,
      isFavorite: false
    }
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F5F6F7' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 text-center lg:text-left">Market Update</h2>
          <button className="text-gray-900 font-medium hover:text-orange-600 transition-colors">
            See All Coins
          </button>
        </div>

        {/* Tabs and Search */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center mb-6 gap-4">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
                style={activeTab === tab ? { backgroundColor: '#603813' } : { backgroundColor: '#FFFFFF' }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:min-w-[250px] lg:w-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search Coin"
              className="w-full pl-12 pr-4 py-2.5 rounded-full border border-gray-300 focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        {/* Market Table - Desktop */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-200 text-sm font-medium text-gray-600">
            <div className="col-span-1">#</div>
            <div className="col-span-3">Name</div>
            <div className="col-span-2">Last Price</div>
            <div className="col-span-2">24h %</div>
            <div className="col-span-2">Market Cap</div>
            <div className="col-span-2">Last 7 Days</div>
          </div>

          {/* Table Rows */}
          {marketData.map((coin, index) => (
            <div
              key={coin.id}
              className={`grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-gray-50 transition-colors ${
                index % 2 === 1 ? 'bg-gray-50' : 'bg-white'
              }`}
            >
              {/* Rank */}
              <div className="col-span-1 flex items-center gap-2">
                <Star
                  className={`w-5 h-5 ${
                    coin.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  }`}
                />
                <span className="font-medium text-gray-900">{coin.rank}</span>
              </div>

              {/* Name */}
              <div className="col-span-3 flex items-center gap-3">
                <img src={coin.icon} alt={coin.name} className="w-8 h-8" />
                <div>
                  <p className="font-semibold text-gray-900">{coin.name}</p>
                  <p className="text-sm text-gray-500">{coin.symbol}</p>
                </div>
              </div>

              {/* Last Price */}
              <div className="col-span-2">
                <p className="font-semibold text-gray-900">{coin.price}</p>
              </div>

              {/* 24h Change */}
              <div className="col-span-2">
                <span
                  className="font-medium"
                  style={{ color: coin.isPositive ? '#58BD7D' : '#D33535' }}
                >
                  {coin.change24h}
                </span>
              </div>

              {/* Market Cap */}
              <div className="col-span-2">
                <p className="font-semibold text-gray-900">{coin.marketCap}</p>
              </div>

              {/* Chart and Trade Button */}
              <div className="col-span-2 flex items-center justify-between">
                <img src={coin.chart} alt="Chart" className="h-10" />
                <button
                  className="px-5 py-2 rounded-full font-medium text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: coin.isFavorite ? '#603813' : '#FFFFFF', color: coin.isFavorite ? '#FFFFFF' : '#1F2937', border: coin.isFavorite ? 'none' : '1px solid #E5E7EB' }}
                >
                  Trade
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Market Cards - Mobile */}
        <div className="lg:hidden space-y-4">
          {marketData.map((coin) => (
            <div key={coin.id} className="bg-white rounded-2xl shadow-sm p-4">
              {/* Header Row */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Star
                    className={`w-5 h-5 ${
                      coin.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                  <span className="font-medium text-gray-600">#{coin.rank}</span>
                  <img src={coin.icon} alt={coin.name} className="w-8 h-8" />
                  <div>
                    <p className="font-semibold text-gray-900">{coin.name}</p>
                    <p className="text-sm text-gray-500">{coin.symbol}</p>
                  </div>
                </div>
              </div>

              {/* Price and Change */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Last Price</p>
                  <p className="font-semibold text-gray-900">{coin.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 mb-1">24h %</p>
                  <span
                    className="font-medium"
                    style={{ color: coin.isPositive ? '#58BD7D' : '#D33535' }}
                  >
                    {coin.change24h}
                  </span>
                </div>
              </div>

              {/* Market Cap */}
              <div className="mb-3">
                <p className="text-sm text-gray-500 mb-1">Market Cap</p>
                <p className="font-semibold text-gray-900">{coin.marketCap}</p>
              </div>

              {/* Chart and Trade Button */}
              <div className="flex items-center justify-between">
                <img src={coin.chart} alt="Chart" className="h-10" />
                <button
                  className="px-5 py-2 rounded-full font-medium transition-colors hover:opacity-90"
                  style={{ backgroundColor: coin.isFavorite ? '#603813' : '#FFFFFF', color: coin.isFavorite ? '#FFFFFF' : '#1F2937', border: coin.isFavorite ? 'none' : '1px solid #E5E7EB' }}
                >
                  Trade
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Market;