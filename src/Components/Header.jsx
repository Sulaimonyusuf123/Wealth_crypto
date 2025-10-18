import React, { useState } from 'react';
import { Phone, User, Menu, X } from 'lucide-react';
import log1 from "../Components/log.png";
import heroImage from "../Components/hero.png";
import welcome from "../Components/strokes.png";
import online from "../Components/online.png";
import bank from "../Components/bank.svg";
import withdrawal from "../Components/withdrawal.svg";
import money from "../Components/money.svg";
import one from "../Components/hero.png";
import two from "../Components/hero.png";
import three from "../Components/three.svg";
import four from "../Components/four.svg";
import mobile from "../Components/mobile.svg";
import home from "../Components/home.svg";
import exchange from "../Components/exchange.svg";
import master from "../Components/master.svg";
import onlineBusiness from "../Components/online.png";
import other from "../Components/others.svg";
import news from "../Components/News.png";
import partners from "../Components/partners.png"
import { Link } from 'react-router-dom';
import Footer from './Footer';

export default function BankingLandingPage() {
  const [activeTab, setActiveTab] = useState('personal');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            {/* Left Side - Personal/Business Toggle - Desktop aligned with nav */}
            <div className="flex items-center gap-2 sm:gap-4 lg:ml-40 border-b border-gray-200 pb-3 flex-1 lg:mr-4">
              <button
                onClick={() => setActiveTab('personal')}
                className={`flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium transition-colors ${
                  activeTab === 'personal' ? 'text-emerald-500' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center ${
                  activeTab === 'personal' ? 'bg-emerald-500' : 'bg-gray-400'
                }`}>
                  <User className="w-2 h-2 sm:w-3 sm:h-3 text-white" />
                </div>
                <span className="hidden sm:inline">Personal</span>
              </button>
              <button
                onClick={() => setActiveTab('business')}
                className={`flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium transition-colors ${
                  activeTab === 'business' ? 'text-emerald-500' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded flex items-center justify-center ${
                  activeTab === 'business' ? 'bg-emerald-500' : 'bg-gray-400'
                }`}>
                  <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z"/>
                  </svg>
                </div>
                <span className="hidden sm:inline">Business</span>
              </button>
            </div>

            {/* Right Side - Contact & Sign in */}
            <div className="flex items-center gap-2 sm:gap-4 border-b border-gray-200 pb-3">
              <a href="tel:2-00-545-7890" className="hidden lg:flex items-center gap-2 text-emerald-500 text-sm font-medium hover:text-emerald-600">
                <Phone className="w-4 h-4" />
                2-00-545-7890
              </a>
              <a href="tel:2-00-545-7890" className="lg:hidden text-emerald-500 hover:text-emerald-600">
                <Phone className="w-4 h-4" />
              </a>
              <Link to="/signup" className="hidden sm:flex items-center gap-2 text-gray-500 text-sm font-medium hover:text-gray-700">
                <User className="w-4 h-4" />
                Sign up/Login
              </Link>
              <Link to="/signup" className="sm:hidden text-gray-500 hover:text-gray-700">
                <User className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

     {/* Main Navigation */}
<nav className="bg-white shadow-sm sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16 sm:h-20">
      {/* Logo */}
      <div className="flex items-center gap-2 sm:gap-3">
        <img src={log1} alt="TurkeyIsBank Logo" className="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
        <span className="text-sm sm:text-xl font-bold text-gray-900">TURKEYISBANK</span>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex items-center gap-8">
        <a href="#home" className="text-gray-700 hover:text-emerald-500 font-medium transition-colors">Home</a>
        <a href="#loans" className="text-gray-500 hover:text-emerald-500 font-medium transition-colors">Loans</a>
        <a href="#about" className="text-gray-500 hover:text-emerald-500 font-medium transition-colors">About us</a>
        <a href="#services" className="text-gray-500 hover:text-emerald-500 font-medium transition-colors">Services</a>
        <a href="#pages" className="text-gray-500 hover:text-emerald-500 font-medium transition-colors">Pages</a>
        <a href="#blog" className="text-gray-500 hover:text-emerald-500 font-medium transition-colors">Blog</a>
      </div>

      {/* Desktop Get Started Button */}
      <button className="hidden md:block bg-emerald-500 hover:bg-emerald-600 text-white px-4 sm:px-8 py-2 sm:py-3 rounded-full font-medium transition-colors text-sm sm:text-base">
        Get Started
      </button>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden text-gray-700 hover:text-emerald-500 transition-colors"
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
    </div>
  </div>

  {/* Mobile Menu - Positioned on the right */}
  {mobileMenuOpen && (
    <div className="lg:hidden absolute right-0 top-full w-64 bg-white shadow-lg border-l border-gray-200">
      <div className="px-6 py-4 space-y-3">
        <a href="#home" className="block text-gray-700 hover:text-emerald-500 font-medium py-2 transition-colors">Home</a>
        <a href="#loans" className="block text-gray-500 hover:text-emerald-500 font-medium py-2 transition-colors">Loans</a>
        <a href="#about" className="block text-gray-500 hover:text-emerald-500 font-medium py-2 transition-colors">About us</a>
        <a href="#services" className="block text-gray-500 hover:text-emerald-500 font-medium py-2 transition-colors">Services</a>
        <a href="#pages" className="block text-gray-500 hover:text-emerald-500 font-medium py-2 transition-colors">Pages</a>
        <a href="#blog" className="block text-gray-500 hover:text-emerald-500 font-medium py-2 transition-colors">Blog</a>
        <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-full font-medium transition-colors mt-4">
          Get Started
        </button>
      </div>
    </div>
  )}
</nav>

  {/* Hero Section */}
      <div className="relative h-[400px] sm:h-[550px] lg:h-[710px] mb-32 sm:mb-0">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        {/* Text Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="space-y-4 sm:space-y-6 max-w-2xl">
            <p className="text-emerald-400 font-medium flex items-center gap-2 text-sm sm:text-base">
              <img src={welcome} alt="Welcome icon" className="w-4 h-3 sm:w-6 sm:h-4" />
              Welcome To TURKEYISBANK
            </p>
            <h1 className="text-black font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight">
              Banking Made Simple,<br />
              Smart, and <span className="text-emerald-400">Secure.</span>
            </h1>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium transition-colors text-sm sm:text-base w-full sm:w-auto">
                Create account
              </button>
              <button className="bg-gray-900 hover:bg-gray-800 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium transition-colors text-sm sm:text-base w-full sm:w-auto">
                Learn more
              </button>
            </div>
          </div>
        </div>

     <div className="absolute -bottom-6 sm:bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full sm:translate-y-1/2 z-20 w-full max-w-5xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {/* Money Transfer Card */}
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
              <img src={money} alt="Money Transfer" className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mb-2 sm:mb-4" />
              <h3 className="font-semibold text-gray-900 text-xs sm:text-sm lg:text-lg">Money Transfer</h3>
            </div>

            {/* Withdrawal Card - Highlighted */}
            <div className="bg-emerald-500 rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
              <img src={withdrawal} alt="Withdrawal" className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mb-2 sm:mb-4 brightness-0 invert" />
              <h3 className="font-semibold text-white text-xs sm:text-sm lg:text-lg">Withdrawal</h3>
            </div>

            {/* Bank Deposit Card */}
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
              <img src={bank} alt="Bank Deposit" className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mb-2 sm:mb-4" />
              <h3 className="font-semibold text-gray-900 text-xs sm:text-sm lg:text-lg">Bank Deposit</h3>
            </div>

            {/* Online Payment Card */}
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
              <img src={online} alt="Online Payment" className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mb-2 sm:mb-4" />
              <h3 className="font-semibold text-gray-900 text-xs sm:text-sm lg:text-lg">Online payment</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to account for overlapping cards */}
      <div className="h-20 sm:h-24 lg:h-32"></div>

      {/* About Us Section */}
      <div className="py-12 sm:py-16" style={{ backgroundColor: '#F7F7F7' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-32 items-center">
            
           {/* Left Side - Images */}
<div className="relative h-[400px] sm:h-[500px] lg:h-[650px] w-full sm:w-auto" style={{ minWidth: 'auto', smMinWidth: '700px' }}>
  {/* Stats Badge - 10.0 Years - Top Left */}
  <div 
    className="absolute top-0 left-0 z-30 bg-emerald-500 text-white rounded-lg shadow-lg flex flex-col items-center justify-center w-[120px] h-[70px] sm:w-[150px] sm:h-[85px] lg:w-[205px] lg:h-[104px]"
  >
    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold">10.0</div>
    <div className="text-xs sm:text-sm lg:text-base">Years</div>
  </div>

  {/* First Image (Left/Bottom) */}
  <div className="absolute left-0 bottom-0 z-10">
    <img 
      src={two} 
      alt="Team meeting" 
      className="rounded-lg shadow-lg object-cover w-[250px] h-[290px] sm:w-[320px] sm:h-[370px] lg:w-[432px] lg:h-[498px]" 
    />
  </div>

  {/* Second Image (Right/Top) - Overlaps first by half */}
  <div className="absolute left-[125px] sm:left-[160px] lg:left-[216px] top-0 z-20">
    <img 
      src={one} 
      alt="Office work" 
      className="rounded-lg shadow-lg object-cover w-[250px] h-[290px] sm:w-[320px] sm:h-[370px] lg:w-[432px] lg:h-[498px]" 
    />
  </div>
  
  {/* Stats Badge - 3.5m - Bottom Right */}
  <div 
    className="absolute bottom-0 right-0 sm:right-[30px] lg:right-[50px] z-30 bg-emerald-500 text-white rounded-lg shadow-lg flex flex-col items-center justify-center w-[120px] h-[70px] sm:w-[150px] sm:h-[85px] lg:w-[205px] lg:h-[104px]"
  >
    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold">3.5m</div>
    <div className="text-xs sm:text-sm lg:text-base">Accounts</div>
  </div>
</div>

            {/* Right Side - Content */}
            <div className="space-y-4 sm:space-y-6">
              {/* Section Label */}
       <div className="flex items-center gap-2 text-emerald-500 font-medium justify-center sm:justify-start">
  <img src={welcome} alt="Strokes" className="w-6 h-4" />
  <span>About us</span>
</div>

              {/* Heading */}
             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 text-center sm:text-left">
  Not Fast Decisions But Good <span className="text-emerald-500">Decisions</span> Fast
</h2>

             {/* Our Goals */}
<div className="space-y-3">
  <div className="flex items-start gap-3 flex-col sm:flex-row items-center sm:items-start">
    <div className="flex items-center gap-3 sm:gap-0 sm:block">
      <img src={three} alt="Goals icon" className="w-6 h-6 sm:w-8 sm:h-8 sm:mt-1 flex-shrink-0" />
      <h3 className="font-bold text-gray-900 text-base sm:text-lg sm:mb-2">Our Goals</h3>
    </div>
    <div className="text-center sm:text-left">
      <p className="text-gray-600 text-sm leading-relaxed">
        We're redefining banking for the modern world. Combining innovation, transparency, and human-centered design to make money management simple, secure, and effortless.
      </p>
    </div>
  </div>
</div>

{/* Our Vision */}
<div className="space-y-3">
  <div className="flex items-start gap-3 flex-col sm:flex-row items-center sm:items-start">
    <div className="flex items-center gap-3 sm:gap-0 sm:block">
      <img src={four} alt="Vision icon" className="w-6 h-6 sm:w-8 sm:h-8 sm:mt-1 flex-shrink-0" />
      <h3 className="font-bold text-gray-900 text-base sm:text-lg sm:mb-2">Our Vision</h3>
    </div>
    <div className="text-center sm:text-left">
      <p className="text-gray-600 text-sm leading-relaxed">
        Built for you, not just your balance! Our goal is to empower every customer with smart tools, real-time insights, and total control over their finances.
      </p>
    </div>
  </div>
</div>

              {/* More About Us Button */}
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium transition-colors mt-4 text-sm sm:text-base w-full sm:w-auto">
                More About us
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Services Detail Section */}
      <div className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="flex items-center justify-center gap-2 text-emerald-500 font-medium mb-4 text-sm sm:text-base">
              <img src={welcome} alt="Strokes" className="w-4 h-3 sm:w-6 sm:h-4" />
              <span>Best Services</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 px-4">
              Entirely Providing The Best <span className="text-emerald-500">Services</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
              We offer a wide range of services to our customers to make their money management a breeze and transactions smooth and digital.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {/* Mobile Banking Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-xl transition-shadow flex flex-col items-center justify-center text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <img src={mobile} alt="Mobile Banking" className="w-12 h-12 sm:w-14 sm:h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-3 sm:mb-4">Mobile Banking</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Bank anytime, anywhere with our mobile app that puts the power of banking in the palm of your hand.
              </p>
            </div>

            {/* Internet Banking Card - Highlighted */}
            <div className="bg-emerald-500 rounded-lg p-6 sm:p-8 hover:shadow-xl transition-shadow flex flex-col items-center justify-center text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <img src={home} alt="Internet Banking" className="w-12 h-12 sm:w-14 sm:h-14 brightness-0 invert" />
              </div>
              <h3 className="font-bold text-white text-lg sm:text-xl mb-3 sm:mb-4">Internet Banking</h3>
              <p className="text-white text-sm leading-relaxed">
                Access your accounts, transfer funds, and manage your finances from the comfort of your home.
              </p>
            </div>

            {/* Money Exchange Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-xl transition-shadow flex flex-col items-center justify-center text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <img src={exchange} alt="Money Exchange" className="w-12 h-12 sm:w-14 sm:h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-3 sm:mb-4">Money Exchange</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Exchange currencies at competitive rates with secure and fast international transfers.
              </p>
            </div>

            {/* Your Master Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-xl transition-shadow flex flex-col items-center justify-center text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <img src={master} alt="Master Card" className="w-12 h-12 sm:w-14 sm:h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-3 sm:mb-4">Your Master Card</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Enjoy exclusive perks and rewards with our premium master card accepted worldwide.
              </p>
            </div>

            {/* Online Business Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-xl transition-shadow flex flex-col items-center justify-center text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <img src={onlineBusiness} alt="Online Business" className="w-12 h-12 sm:w-14 sm:h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-3 sm:mb-4">Online Business</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We support a vast range of online payment gateways to make your business transactions seamless.
              </p>
            </div>

            {/* Others Loan Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-xl transition-shadow flex flex-col items-center justify-center text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <img src={other} alt="Others Loan" className="w-12 h-12 sm:w-14 sm:h-14" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg sm:text-xl mb-3 sm:mb-4">Others Loan</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Get instant loans to start your journey with convenient repayment options tailored to your needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="flex items-center justify-center gap-2 text-emerald-500 font-medium mb-4 text-sm sm:text-base">
              <img src={welcome} alt="Strokes" className="w-4 h-3 sm:w-6 sm:h-4" />
              <span>Pricing Plan</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 px-4">
              Grab our Mega Deposit <span className="text-emerald-500">Package</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base px-4">
              Check out our best range of Plans For you.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <div className="bg-white hover:bg-emerald-500 rounded-lg shadow-lg hover:shadow-2xl p-6 sm:p-8 flex flex-col items-center transition-all duration-300 hover:scale-105 group">
              <div className="text-center mb-6">
                <div className="text-4xl sm:text-5xl font-bold text-gray-900 group-hover:text-white mb-2 transition-colors">8.35%</div>
                <div className="text-sm text-gray-600 group-hover:text-white transition-colors">For a Month</div>
              </div>
              <div className="w-full border-t border-gray-200 group-hover:border-emerald-400 pt-6 mb-6 transition-colors">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-white text-center mb-6 transition-colors">Basic</h3>
                <ul className="space-y-3 text-center text-gray-600 group-hover:text-white text-sm mb-8 transition-colors">
                  <li>Maximum Deposit $5,000,000</li>
                  <li>Up to 5 Accounts Available</li>
                  <li>16 Hours support</li>
                  <li>Free Bank Line</li>
                </ul>
              </div>
              <button className="bg-emerald-500 group-hover:bg-white text-white group-hover:text-emerald-500 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium transition-colors w-full text-sm sm:text-base">
                Booking Now
              </button>
            </div>

            {/* Premium Plan - Default Highlighted */}
            <div className="bg-emerald-500 rounded-lg shadow-2xl p-6 sm:p-8 flex flex-col items-center transform md:scale-105">
              <div className="text-center mb-6">
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">8.35%</div>
                <div className="text-sm text-white">For a Month</div>
              </div>
              <div className="w-full border-t border-emerald-400 pt-6 mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white text-center mb-6">Premium</h3>
                <ul className="space-y-3 text-center text-white text-sm mb-8">
                  <li>Maximum Deposit $8,000,000</li>
                  <li>Up to 8 Accounts Available</li>
                  <li>16 Hours support</li>
                  <li>Free Bank Line</li>
                </ul>
              </div>
              <button className="bg-white hover:bg-gray-100 text-emerald-500 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium transition-colors w-full text-sm sm:text-base">
                Booking Now
              </button>
            </div>

      {/* Advance Plan */}
      <div className="bg-white hover:bg-emerald-500 rounded-lg shadow-lg hover:shadow-2xl p-8 flex flex-col items-center transition-all duration-300 hover:scale-105 group">
        <div className="text-center mb-6">
          <div className="text-5xl font-bold text-gray-900 group-hover:text-white mb-2 transition-colors">8.35%</div>
          <div className="text-sm text-gray-600 group-hover:text-white transition-colors">For a Month</div>
        </div>
        <div className="w-full border-t border-gray-200 group-hover:border-emerald-400 pt-6 mb-6 transition-colors">
          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-white text-center mb-6 transition-colors">Advance</h3>
          <ul className="space-y-3 text-center text-gray-600 group-hover:text-white text-sm mb-8 transition-colors">
            <li>Maximum Deposit $5,000,000</li>
            <li>Up to 5 Accounts Available</li>
            <li>16 Hours support</li>
            <li>Free Bank Line</li>
          </ul>
        </div>
        <button className="bg-emerald-500 group-hover:bg-white text-white group-hover:text-emerald-500 px-8 py-3 rounded-full font-medium transition-colors w-full">
          Booking Now
        </button>
      </div>
    </div>
  </div>
</div>








<div 
  className=" py-24 bg-cover bg-center h-[400px] "
  style={{ backgroundImage: `url(${news})` }}
>
</div>
{/* Partner Banks Logos - Single Image */}
    <div className=" mt-[-40px] mb-24">
      <img 
        src={partners} 
        alt="Partner Banks" 
        className="w-full  h-[100px] object-contain"
      />
    </div>
<div>
    <Footer />
</div>
    </div>
  );
}