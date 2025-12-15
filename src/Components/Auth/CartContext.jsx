// 1. UPDATED CartContext.js - Add Shortlist functionality
import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [shortlistItems, setShortlistItems] = useState([]);
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showShortlistDropdown, setShowShortlistDropdown] = useState(false);

  // Cart Functions
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Shortlist Functions
  const addToShortlist = (product) => {
    setShortlistItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev; // Already in shortlist
      }
      return [...prev, product];
    });
  };

  const removeFromShortlist = (productId) => {
    setShortlistItems(prev => prev.filter(item => item.id !== productId));
  };

  const isInShortlist = (productId) => {
    return shortlistItems.some(item => item.id === productId);
  };

  const clearShortlist = () => {
    setShortlistItems([]);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal,
      showCartDropdown,
      setShowCartDropdown,
      // Shortlist
      shortlistItems,
      addToShortlist,
      removeFromShortlist,
      isInShortlist,
      clearShortlist,
      showShortlistDropdown,
      setShowShortlistDropdown
    }}>
      {children}
    </CartContext.Provider>
  );
};