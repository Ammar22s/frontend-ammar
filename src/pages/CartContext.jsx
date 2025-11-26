CartContext.jsx

import React, { createContext, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Anda bisa menambahkan state dan logika keranjang di sini nanti
  const cartData = {
    items: [],
    totalItems: 0,
    addItem: () => console.log('Item ditambahkan!'),
  };

  return (
    <CartContext.Provider value={cartData}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);