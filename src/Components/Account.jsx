import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import account1 from '../Components/accounts3.png';
import account2 from '../Components/accounts2.png';
import account3 from '../Components/accounts1.png';
import chart from "../Components/chart.png"

export default function AccountComponent() {
  const transactions = [
    {
      id: 1,
      name: 'Spotify Subscription',
      date: '25 Jan 2021',
      category: 'Shopping',
      cardNumber: '1234 ****',
      status: 'Pending',
      amount: -150,
      icon: '🎵',
      bgColor: 'bg-cyan-100'
    },
    {
      id: 2,
      name: 'Mobile Service',
      date: '25 Jan 2021',
      category: 'Service',
      cardNumber: '1234 ****',
      status: 'Completed',
      amount: -340,
      icon: '🔧',
      bgColor: 'bg-blue-100'
    },
    {
      id: 3,
      name: 'Emily Wilson',
      date: '25 Jan 2021',
      category: 'Transfer',
      cardNumber: '1234 ****',
      status: 'Completed',
      amount: 780,
      icon: '👤',
      bgColor: 'bg-pink-100'
    }
  ];

  const invoices = [
    { name: 'Apple Store', time: '5h ago', amount: 450, icon: '🍎', bgColor: 'bg-cyan-100' },
    { name: 'Michael', time: '2 days ago', amount: 160, icon: '👤', bgColor: 'bg-yellow-100' },
    { name: 'Playstation', time: '5 days ago', amount: 1085, icon: '🎮', bgColor: 'bg-blue-100' },
    { name: 'William', time: '10 days ago', amount: 90, icon: '👤', bgColor: 'bg-pink-100' }
  ];

  const weeklyData = [
    { day: 'Sat', debit: 7560, credit: 5420 },
    { day: 'Sun', debit: 3200, credit: 6800 },
    { day: 'Mon', debit: 4500, credit: 3800 },
    { day: 'Tue', debit: 5200, credit: 7200 },
    { day: 'Wed', debit: 6800, credit: 4200 },
    { day: 'Thu', debit: 7800, credit: 6400 },
    { day: 'Fri', debit: 8200, credit: 7800 }
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          {/* Balance Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <img src={account1} alt="My Balance" className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <span className="text-gray-600 text-sm">My Balance</span>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-800">$12,750</p>
            </div>

            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <img src={account2} alt="Income" className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <span className="text-gray-600 text-sm">Income</span>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-800">$5,600</p>
            </div>

            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-pink-100 rounded-full flex items-center justify-center">
                  <img src={account3} alt="Expense" className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <span className="text-gray-600 text-sm">Expense</span>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-800">$3,460</p>
            </div>
          </div>

          {/* Last Transaction */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
            <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4 md:mb-6">Last Transaction</h2>
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-gray-100 last:border-0 gap-3">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className={`w-10 h-10 md:w-12 md:h-12 ${transaction.bgColor} rounded-full flex items-center justify-center text-lg md:text-xl flex-shrink-0`}>
                      {transaction.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm md:text-base">{transaction.name}</p>
                      <p className="text-xs md:text-sm text-gray-500">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 md:gap-6 ml-13 sm:ml-0">
                    <span className="text-gray-600 text-xs md:text-sm">{transaction.category}</span>
                    <span className="text-gray-400 text-xs md:text-sm">{transaction.cardNumber}</span>
                    <span className={`text-xs md:text-sm px-2 md:px-3 py-1 rounded-full ${
                      transaction.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {transaction.status}
                    </span>
                    <span className={`font-semibold text-sm md:text-base ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? '+' : ''}{transaction.amount < 0 ? '-' : ''}${Math.abs(transaction.amount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Debit & Credit Overview */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
            <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-2">Debit & Credit Overview</h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4 mb-6">
              <span className="text-gray-600 text-sm md:text-base">
                <span className="text-red-600 font-semibold">$7,560</span> Debited & 
                <span className="text-green-600 font-semibold"> $5,420</span> Credited in this Week
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span className="text-xs md:text-sm text-gray-600">Debit</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-xs md:text-sm text-gray-600">Credit</span>
                </div>
              </div>
            </div>
            
            {/* Bar Chart with Recharts */}
            <ResponsiveContainer width="100%" height={200} className="md:h-[250px]">
              <BarChart data={weeklyData} barGap={2}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  className="md:text-sm"
                />
                <YAxis hide />
                <Bar dataKey="credit" fill="#10b981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="debit" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-4 md:space-y-6">
          {/* Account Info */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
            <div className="mb-4">
              <p className="text-xs md:text-sm text-gray-600 mb-1">Account number</p>
              <p className="text-lg md:text-xl font-bold text-gray-800">9095311593</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 md:py-3 px-3 md:px-4 rounded-xl transition-colors text-sm md:text-base">
                Deposit
              </button>
              <button className="bg-white hover:bg-gray-50 text-red-600 font-semibold py-2 md:py-3 px-3 md:px-4 rounded-xl border-2 border-red-600 transition-colors text-sm md:text-base">
                Withdraw
              </button>
            </div>
          </div>

          {/* Expense Statistics */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-800 mb-4 md:mb-6">Expense Statistics</h3>
            <div className="w-full flex justify-center">
              <img src={chart} alt="Expense Statistics Chart" className="w-full max-w-sm" />
            </div>
          </div>

          {/* Invoices Sent */}
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-800 mb-4">Invoices Sent</h3>
            <div className="space-y-3">
              {invoices.map((invoice, index) => (
                <div key={index} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 md:w-10 md:h-10 ${invoice.bgColor} rounded-full flex items-center justify-center text-base md:text-lg flex-shrink-0`}>
                      {invoice.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-xs md:text-sm">{invoice.name}</p>
                      <p className="text-xs text-gray-500">{invoice.time}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-gray-800 text-sm md:text-base">${invoice.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}