import React, { useState } from 'react';
import { ChevronDown, Edit2 } from 'lucide-react';

export const Settings = () => {
  const [activeTab, setActiveTab] = useState('edit-profile');
  const [notifications, setNotifications] = useState({
    digitalCurrency: true,
    merchantOrder: false,
    recommendation: true
  });
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);

  const tabs = [
    { id: 'edit-profile', label: 'Edit Profile' },
    { id: 'preferences', label: 'Preferences' },
    { id: 'security', label: 'Security' }
  ];

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-8">
        {/* Tabs */}
        <div className="flex gap-4 md:gap-8 border-b border-gray-200 mb-6 md:mb-8 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 md:pb-4 px-1 text-xs md:text-sm font-medium transition-colors relative whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-teal-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500" />
              )}
            </button>
          ))}
        </div>

        {/* Edit Profile Tab */}
        {activeTab === 'edit-profile' && (
          <div>
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 mb-6 md:mb-8">
              {/* Profile Picture */}
              <div className="relative mx-auto md:mx-0">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
                  alt="Profile"
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover"
                />
                <button className="absolute bottom-0 right-0 w-8 h-8 md:w-10 md:h-10 bg-teal-500 rounded-full flex items-center justify-center text-white hover:bg-teal-600 transition-colors">
                  <Edit2 className="w-3 h-3 md:w-4 md:h-4" />
                </button>
              </div>

              {/* Form Fields */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Charlene Reed"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    User Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Charlene Reed"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="charlenereed@gmail.com"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    defaultValue="**********"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue="25 January 1990"
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                    />
                    <ChevronDown className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Present Address
                  </label>
                  <input
                    type="text"
                    defaultValue="San Jose, California, USA"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Permanent Address
                  </label>
                  <input
                    type="text"
                    defaultValue="San Jose, California, USA"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    defaultValue="San Jose"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    defaultValue="45962"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    defaultValue="USA"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button className="w-full md:w-auto px-8 md:px-12 py-2 md:py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors font-medium text-sm md:text-base">
                Save
              </button>
            </div>
          </div>
        )}

        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
              <div>
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <input
                  type="text"
                  defaultValue="USD"
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                />
              </div>
              <div>
                <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                  Time Zone
                </label>
                <input
                  type="text"
                  defaultValue="(GMT-12:00) International Date Line West"
                  className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                />
              </div>
            </div>

            <div className="mb-6 md:mb-8">
              <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Notification</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, digitalCurrency: !prev.digitalCurrency }))}
                    className={`relative w-11 md:w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                      notifications.digitalCurrency ? 'bg-teal-500' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        notifications.digitalCurrency ? 'translate-x-5 md:translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                  <span className="text-xs md:text-sm text-gray-700">I send or receive digita currency</span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, merchantOrder: !prev.merchantOrder }))}
                    className={`relative w-11 md:w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                      notifications.merchantOrder ? 'bg-teal-500' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        notifications.merchantOrder ? 'translate-x-5 md:translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                  <span className="text-xs md:text-sm text-gray-700">I receive merchant order</span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, recommendation: !prev.recommendation }))}
                    className={`relative w-11 md:w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                      notifications.recommendation ? 'bg-teal-500' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        notifications.recommendation ? 'translate-x-5 md:translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                  <span className="text-xs md:text-sm text-gray-700">There are recommendation for my account</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button className="w-full md:w-auto px-8 md:px-12 py-2 md:py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors font-medium text-sm md:text-base">
                Save
              </button>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div>
            <div className="mb-6 md:mb-8">
              <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Two-factor Authentication</h3>
              <div className="flex items-center gap-3 md:gap-4">
                <button
                  onClick={() => setTwoFactorAuth(!twoFactorAuth)}
                  className={`relative w-11 md:w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                    twoFactorAuth ? 'bg-teal-500' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      twoFactorAuth ? 'translate-x-5 md:translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className="text-xs md:text-sm text-gray-700">Enable or disable two factor authentication</span>
              </div>
            </div>

            <div className="mb-6 md:mb-8">
              <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Change Password</h3>
              <div className="max-w-full md:max-w-md space-y-4">
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    defaultValue="**********"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    defaultValue="**********"
                    className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 text-sm md:text-base"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button className="w-full md:w-auto px-8 md:px-12 py-2 md:py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors font-medium text-sm md:text-base">
                Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};