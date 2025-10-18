import React from 'react';
import { User, Wrench } from 'lucide-react';
import loan2 from '../Components/loan2.png';
import loan3 from '../Components/loan3.png';

export const Loans = () => {
  const loanTypes = [
    {
      icon: <User className="w-6 h-6 text-blue-500" />,
      bgColor: 'bg-blue-100',
      title: 'Personal Loans',
      amount: '$50,000',
      isImage: false
    },
    {
      icon: loan2,
      bgColor: 'bg-yellow-100',
      title: 'Corporate Loans',
      amount: '$100,000',
      isImage: true
    },
    {
      icon: loan3,
      bgColor: 'bg-pink-100',
      title: 'Business Loans',
      amount: '$500,000',
      isImage: true
    },
    {
      icon: <Wrench className="w-6 h-6 text-teal-500" />,
      bgColor: 'bg-teal-100',
      title: 'Custom Loans',
      amount: 'Choose Money',
      isImage: false
    }
  ];

  const activeLoans = [
    { sl: '01.', money: '$100,000', left: '$40,500', duration: '8 Months', rate: '12%', installment: '$2,000 / month' },
    { sl: '02.', money: '$500,000', left: '$250,000', duration: '36 Months', rate: '10%', installment: '$8,000 / month' },
    { sl: '03.', money: '$900,000', left: '$40,500', duration: '12 Months', rate: '12%', installment: '$5,000 / month' },
    { sl: '04.', money: '$50,000', left: '$40,500', duration: '25 Months', rate: '5%', installment: '$2,000 / month' },
    { sl: '05.', money: '$50,000', left: '$40,500', duration: '5 Months', rate: '16%', installment: '$10,000 / month' },
    { sl: '06.', money: '$80,000', left: '$25,500', duration: '14 Months', rate: '8%', installment: '$2,000 / month' },
    { sl: '07.', money: '$12,000', left: '$5,500', duration: '9 Months', rate: '13%', installment: '$500 / month' },
    { sl: '08.', money: '$160,000', left: '$100,800', duration: '3 Months', rate: '12%', installment: '$900 / month' }
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Loan Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {loanTypes.map((loan, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className={`${loan.bgColor} p-3 rounded-full`}>
                {loan.isImage ? (
                  <img src={loan.icon} alt={loan.title} className="w-6 h-6" />
                ) : (
                  loan.icon
                )}
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">{loan.title}</p>
                <p className="text-2xl font-bold text-gray-800">{loan.amount}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Loans Overview */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Active Loans Overview</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">SL No</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Loan Money</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Left to repay</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Duration</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Interest rate</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Installment</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-600">Repay</th>
              </tr>
            </thead>
            <tbody>
              {activeLoans.map((loan, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 text-sm text-gray-700">{loan.sl}</td>
                  <td className="py-4 px-4 text-sm font-medium text-gray-800">{loan.money}</td>
                  <td className="py-4 px-4 text-sm text-gray-700">{loan.left}</td>
                  <td className="py-4 px-4 text-sm text-gray-700">{loan.duration}</td>
                  <td className="py-4 px-4 text-sm text-gray-700">{loan.rate}</td>
                  <td className="py-4 px-4 text-sm text-gray-700">{loan.installment}</td>
                  <td className="py-4 px-4">
                    <button className="px-6 py-2 border-2 border-teal-400 text-teal-500 rounded-full text-sm font-medium hover:bg-teal-50 transition-colors">
                      Repay
                    </button>
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50">
                <td className="py-4 px-4 text-sm font-bold text-red-400">Total</td>
                <td className="py-4 px-4 text-sm font-bold text-red-400">$125,0000</td>
                <td className="py-4 px-4 text-sm font-bold text-red-400">$750,000</td>
                <td className="py-4 px-4"></td>
                <td className="py-4 px-4"></td>
                <td className="py-4 px-4 text-sm font-bold text-red-400">$50,000 / month</td>
                <td className="py-4 px-4"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};