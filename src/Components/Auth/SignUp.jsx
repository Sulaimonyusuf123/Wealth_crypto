import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

const Nav = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="/" className="text-white text-2xl font-bold tracking-tight">
              Wealth Wise<span style={{color: '#FF9A27'}}>.</span>
            </a>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              className="text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105" 
              style={{backgroundColor: '#FF9A27'}}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e68a1f'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FF9A27'}
            >
              Start Investment
            </button>
            <button className="bg-white hover:bg-gray-100 text-black p-2.5 rounded-full transition-all duration-200 hover:scale-105">
              <Mail size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });

  const handleSubmit = () => {
    console.log('Login submitted:', formData);
  };

  const navigateToRegister = () => {
    setCurrentPage('register');
  };

  const navigateToHome = () => {
    setCurrentPage('/');
  };

  if (currentPage === 'register') {
    return <RegisterPage onNavigate={setCurrentPage} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Nav />
      
      <div className="pt-20 px-4">
        <div className="max-w-7xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold text-white">Login</h1>
            <div className="text-sm text-gray-400">
              <span className="hover:text-white cursor-pointer" onClick={navigateToHome}>Home</span>
              <span className="mx-2">/</span>
              <span className="text-white">Login</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center pb-20">
          <div className="max-w-md w-full">
            <div className="bg-gray-900/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-800">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Login To Wealth Wise</h1>
                <p className="text-gray-400">Welcome back! Log in now to start trading</p>
                
                <div className="mt-4 inline-flex items-center bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mr-2">
                    <Lock size={14} className="text-white" />
                  </div>
                  <span className="text-green-400 text-xs">https://accounts.wealthwise.com/login</span>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Email/ID</label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Please fill in the email form."
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Please enter a password."
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center text-gray-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.remember}
                      onChange={(e) => setFormData({...formData, remember: e.target.checked})}
                      className="mr-2"
                    />
                    <span className="text-sm">Remember Me</span>
                  </label>
                  <button className="text-sm text-red-500 hover:text-red-400">Forgot Password?</button>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full text-white py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105"
                  style={{backgroundColor: '#B8722C'}}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#9e6226'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#B8722C'}
                >
                  Login
                </button>

                <div className="text-center text-gray-400 text-sm">
                  Not A Member?{' '}
                  <button
                    onClick={navigateToRegister}
                    style={{color: '#FF9A27'}}
                    className="hover:underline font-medium"
                  >
                    Register
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage = ({ onNavigate }) => {
  const [authMethod, setAuthMethod] = useState('email');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    country: 'South Korea (+82)',
    phone: '',
    uidCode: ''
  });

  const handleSubmit = () => {
    console.log('Registration submitted:', formData);
  };

  const navigateToLogin = () => {
    if (onNavigate) onNavigate('login');
  };

  const navigateToHome = () => {
    if (onNavigate) onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Nav />
      
      <div className="pt-20 px-4">
        <div className="max-w-7xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold text-white">Register</h1>
            <div className="text-sm text-gray-400">
              <span className="hover:text-white cursor-pointer" onClick={navigateToHome}>Home</span>
              <span className="mx-2">/</span>
              <span className="text-white">Register</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center pb-20">
          <div className="max-w-md w-full">
            <div className="bg-gray-900/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-800">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Register To Wealth Wise</h1>
                <p className="text-gray-400">Register in advance and enjoy the event benefits</p>
              </div>

              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setAuthMethod('email')}
                  className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${
                    authMethod === 'email'
                      ? 'text-white'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                  style={authMethod === 'email' ? {backgroundColor: '#B8722C'} : {}}
                >
                  Email
                </button>
                <button
                  onClick={() => setAuthMethod('mobile')}
                  className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${
                    authMethod === 'mobile'
                      ? 'text-white'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                  style={authMethod === 'mobile' ? {backgroundColor: '#B8722C'} : {}}
                >
                  Mobile
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Email/ID</label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Please fill in the email form."
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="flex-1 bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                    <button
                      className="px-6 py-3 rounded-lg text-sm font-medium text-white whitespace-nowrap"
                      style={{backgroundColor: '#B8722C'}}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#9e6226'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#B8722C'}
                    >
                      Authenticate
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Password <span className="text-red-500 text-xs">(8 Or More Characters, Including Numbers And Special Characters)</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Please enter a password."
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Please re-enter your password."
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      className="w-full bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    NickName <span className="text-red-500 text-xs">(Requires Special Characters)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Nickname"
                    value={formData.nickname}
                    onChange={(e) => setFormData({...formData, nickname: e.target.value})}
                    className="w-full bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Country</label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                    className="w-full bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors appearance-none cursor-pointer"
                  >
                    <option>South Korea (+82)</option>
                    <option>United States (+1)</option>
                    <option>United Kingdom (+44)</option>
                    <option>Japan (+81)</option>
                    <option>China (+86)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Phone <span className="text-red-500 text-xs">(Enter Numbers Only)</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="ex.) 01012345678 (without '-')"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">UID Code</label>
                  <input
                    type="text"
                    placeholder="Please enter your invitation code."
                    value={formData.uidCode}
                    onChange={(e) => setFormData({...formData, uidCode: e.target.value})}
                    className="w-full bg-gray-800/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full text-white py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105"
                  style={{backgroundColor: '#B8722C'}}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#9e6226'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#B8722C'}
                >
                  Pre-Registration
                </button>

                <div className="text-center text-gray-400 text-sm">
                  Already Have An Account?{' '}
                  <button
                    onClick={navigateToLogin}
                    style={{color: '#FF9A27'}}
                    className="hover:underline font-medium"
                  >
                    Login
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;