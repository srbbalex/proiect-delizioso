import React, { useState } from 'react';
import MenuCard from './MenuCard.jsx';
import bestsellerImg from './assets/bestseller.png';

// Importăm Custom Hooks-urile create de tine
import { useDarkMode } from './hooks/useDarkMode';
import { useCart } from './hooks/useCart';

const menuData = [
  { id: 'p1', category: 'pizza', image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=500", title: "Margherita", price: "$14.00", desc: "Buffalo mozzarella, tomato, basil.", date: "2024-01-10" },
  { id: 'p2', category: 'pizza', image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=500", title: "Diavola", price: "$16.50", desc: "Spicy salami, mozzarella, chili.", date: "2024-02-15" },
  { id: 'p3', category: 'pizza', image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500", title: "Tartufata", price: "$19.00", desc: "Truffle oil, wild mushrooms.", date: "2023-11-20" },
  { id: 'pa1', category: 'pasta', variant: 'horizontal', image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=500", title: "Tagliatelle Ragu", price: "$18.00", desc: "12-hour slow cooked beef ragu.", date: "2024-03-01" },
  { id: 'pa2', category: 'pasta', variant: 'horizontal', image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=500", title: "Pesto Pasta", price: "$15.50", desc: "Hand-made basil pesto, pine nuts.", date: "2023-12-05" },
  { id: 'd1', category: 'drinks', variant: 'drink', image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=500", title: "Chianti", price: "$9.00", desc: "", date: "2023-10-10" },
  { id: 'd2', category: 'drinks', variant: 'drink', image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=500", title: "Limonata", price: "$4.50", desc: "", date: "2024-01-20" },
  { id: 'd3', category: 'drinks', variant: 'drink', image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=500", title: "Aperol Spritz", price: "$12.00", desc: "", date: "2024-04-10" },
  { id: 'd4', category: 'drinks', variant: 'drink', image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=500", title: "Espresso", price: "$3.50", desc: "", date: "2023-09-15" }
];

function App() {
  // --- APELĂM CUSTOM HOOKS ---
  // Toată logica de useEffect, localStorage și calcule a dispărut de aici, e în hook-uri.
  const { theme, toggleTheme } = useDarkMode();
  const { cart, addToCart, removeFromCart, totalPrice, notification } = useCart();

  // State-uri rămase doar pentru UI-ul paginii principale
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // --- LOGICĂ FILTRARE & SORTARE ---
  const getProcessedItems = (category) => {
    let filtered = menuData.filter(item => item.category === category);
    
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      const priceA = parseFloat(a.price.replace('$', ''));
      const priceB = parseFloat(b.price.replace('$', ''));
      if (sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-desc') return priceB - priceA;
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      return 0;
    });
  };

  const pizzas = getProcessedItems('pizza');
  const pastas = getProcessedItems('pasta');
  const drinks = getProcessedItems('drinks');

  return (
    <div className="min-h-screen bg-brand-crem dark:bg-zinc-900 text-brand-maro dark:text-zinc-100 transition-colors duration-500 font-sans selection:bg-brand-portocaliu/20">
      
      {/* --- NAVBAR --- */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border-b border-brand-maro/5 dark:border-white/5">
        <nav className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="h-9 w-9 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center shadow-sm text-xl border border-brand-maro/5">🍩</div>
            <span className="text-xl font-bold tracking-tight text-brand-maro dark:text-white">Delizioso</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {['Pizza', 'Pasta', 'Drinks'].map((item) => (
              <a href={`#${item.toLowerCase()}`} key={item} className="text-sm font-semibold opacity-70 hover:text-brand-portocaliu dark:hover:text-brand-galben transition-all uppercase tracking-widest">
                {item}
              </a>
            ))}
          </div>

          <div onClick={() => setIsCartOpen(true)} className="relative cursor-pointer hover:scale-110 transition-transform p-2 bg-white dark:bg-zinc-800 rounded-full shadow-sm border border-brand-maro/5">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
            </svg>
            <span className="absolute -top-1 -right-1 h-5 w-5 bg-brand-portocaliu text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
              {cart.length}
            </span>
          </div>
        </nav>
      </header>

      {/* --- HERO SECTION --- */}
      <main className="pt-40 pb-20 px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 min-h-screen">
        <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-brand-portocaliu/10 dark:bg-brand-galben/10 border border-brand-portocaliu/20">
            <span className="text-brand-portocaliu dark:text-brand-galben text-[10px] font-black tracking-[0.2em] uppercase">Taste the tradition</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold leading-[1.1] text-brand-maro dark:text-white">
            Authentic <br />
            <span className="text-brand-portocaliu italic font-bold">Flavors</span> for your Soul.
          </h1>
          <p className="text-lg opacity-70 max-w-md mx-auto md:mx-0">
            Hand-crafted pasta and wood-fired pizzas served in a cozy, warm atmosphere.
          </p>
        </div>

        <div className="w-full md:w-1/2 relative flex justify-center">
          <div className="relative w-full aspect-square max-w-[500px] rounded-[3.5rem] overflow-hidden shadow-2xl">
            <img src={bestsellerImg} alt="Best Seller" className="w-full h-full object-cover" />
          </div>
        </div>
      </main>

      {/* --- MENU SECTIONS --- */}
      <section className="bg-white dark:bg-zinc-800/30 py-24 px-8 rounded-t-[4rem] shadow-inner mt-20">
        <div className="max-w-7xl mx-auto">

          {/* CONTROALE FILTRARE */}
          <div className="mb-16 flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-50 dark:bg-zinc-800/50 p-6 rounded-3xl border border-brand-maro/5 dark:border-white/5 shadow-sm">
            <div className="relative w-full md:w-1/2">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50">🔍</span>
              <input 
                type="text" 
                placeholder="Search menu..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-zinc-900 rounded-xl border border-brand-maro/10 dark:border-white/10 focus:outline-none dark:text-white"
              />
            </div>
            <div className="w-full md:w-auto flex items-center gap-3">
              <span className="text-sm font-bold opacity-70">Sort by:</span>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-white dark:bg-zinc-900 rounded-xl border border-brand-maro/10 dark:border-white/10 dark:text-white"
              >
                <option value="default">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="date">Newest Arrivals</option>
              </select>
            </div>
          </div>
          
          {/* SECȚIUNI MENIU */}
          <div id="pizza" className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-brand-portocaliu/10 rounded-lg text-xl">🍕</div>
            <h3 className="text-2xl font-bold dark:text-white">Artisanal Pizzas</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {pizzas.map((item) => <MenuCard key={item.id} onOpenDetails={setSelectedProduct} {...item} />)}
          </div>

          <div id="pasta" className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-brand-portocaliu/10 rounded-lg text-xl">🍝</div>
            <h3 className="text-2xl font-bold dark:text-white">Fresh Pasta</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
            {pastas.map((item) => <MenuCard key={item.id} onOpenDetails={setSelectedProduct} {...item} />)}
          </div>

          <div id="drinks" className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-brand-portocaliu/10 rounded-lg text-xl">🍷</div>
            <h3 className="text-2xl font-bold dark:text-white">House Drinks</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {drinks.map((item) => <MenuCard key={item.id} onOpenDetails={setSelectedProduct} {...item} />)}
          </div>
        </div>
      </section>

      {/* MODAL DETALII */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          <div className="relative bg-white dark:bg-zinc-900 rounded-[3.5rem] max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row border border-white/5">
            <div className="md:w-1/2 h-64 md:h-auto"><img src={selectedProduct.image} className="w-full h-full object-cover" alt="" /></div>
            <div className="md:w-1/2 p-10 flex flex-col justify-center">
              <h2 className="text-4xl font-serif font-bold dark:text-white mb-2">{selectedProduct.title}</h2>
              <p className="text-brand-portocaliu dark:text-brand-galben font-bold text-2xl mb-6">{selectedProduct.price}</p>
              <button 
                onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                className="w-full py-4 bg-brand-portocaliu text-white font-bold rounded-2xl shadow-lg hover:opacity-90 transition-all"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SIDEBAR COȘ */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[400px] bg-white dark:bg-zinc-900 z-[110] shadow-2xl border-l border-brand-maro/5 dark:border-white/5 transform transition-transform duration-500 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold dark:text-white">Your Order</h2>
            <button onClick={() => setIsCartOpen(false)} className="h-10 w-10 flex items-center justify-center bg-brand-crem dark:bg-zinc-800 rounded-full dark:text-white">✕</button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-4">
            {cart.map((item) => (
              <div key={item.cartId} className="flex items-center gap-4 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border dark:border-zinc-700 group">
                <img src={item.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm dark:text-white">{item.title}</h4>
                  <p className="text-brand-portocaliu dark:text-brand-galben font-bold text-xs">{item.price}</p>
                </div>
                <button onClick={() => removeFromCart(item.cartId)} className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">✕</button>
              </div>
            ))}
          </div>
          <div className="border-t dark:border-zinc-800 pt-6 mt-6 space-y-4">
            <div className="flex justify-between font-bold text-xl dark:text-white">
              <span>Total:</span>
              <span className="text-brand-portocaliu dark:text-brand-galben">${totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full py-4 bg-brand-maro dark:bg-brand-galben text-white dark:text-zinc-900 font-bold rounded-2xl transition-all">Checkout</button>
          </div>
        </div>
      </div>

      {/* THEME TOGGLE */}
      <button 
        onClick={toggleTheme}
        className="fixed bottom-8 right-8 h-14 w-14 bg-brand-portocaliu dark:bg-brand-galben text-white dark:text-zinc-900 rounded-full shadow-2xl flex items-center justify-center text-xl z-50 hover:scale-110 transition-all"
      >
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      {/* NOTIFICARE TOAST */}
      {notification && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[120] bg-brand-maro dark:bg-white text-white dark:text-zinc-900 px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 animate-bounce">
          <div className="h-6 w-6 bg-brand-portocaliu dark:bg-brand-galben rounded-full flex items-center justify-center text-white text-xs font-bold">✓</div>
          <span className="font-bold text-sm">{notification}</span>
        </div>
      )}

    </div>
  );
}

export default App;