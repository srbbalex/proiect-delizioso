import { useState, useEffect } from 'react';

export function useCart() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('delizioso-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [notification, setNotification] = useState(null);

  useEffect(() => {
    localStorage.setItem('delizioso-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => [...prev, { ...product, cartId: Date.now() }]);
    setNotification(`${product.title} added to cart! 🍽️`);
    setTimeout(() => setNotification(null), 3000);
  };

  const removeFromCart = (cartId) => {
    const itemToRemove = cart.find(item => item.cartId === cartId);
    setCart(prev => prev.filter(item => item.cartId !== cartId));
    if (itemToRemove) {
      setNotification(`${itemToRemove.title} removed! 🗑️`);
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const totalPrice = cart.reduce((sum, item) => {
    const priceValue = parseFloat(item.price.replace('$', ''));
    return sum + priceValue;
  }, 0);

  return { cart, addToCart, removeFromCart, totalPrice, notification };
}