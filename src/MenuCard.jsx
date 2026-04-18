import React from 'react';

export default function MenuCard({ variant = "vertical", image, title, price, desc, onOpenDetails }) {
  const handleClick = () => {
    if (onOpenDetails) onOpenDetails({ image, title, price, desc });
  };

  if (variant === "horizontal") {
    return (
      <div className="flex items-center bg-white/40 backdrop-blur-sm p-4 rounded-[2.5rem] border border-brand-maro/5 hover:bg-white hover:shadow-xl transition-all duration-300 gap-6 group">
        <div className="w-32 h-32 md:w-44 md:h-44 shrink-0 rounded-[2rem] overflow-hidden shadow-md">
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="flex-1 pr-4">
          <div className="flex justify-between items-start mb-1">
            <h4 className="text-xl font-bold text-brand-maro tracking-tight">{title}</h4>
            <span className="text-brand-portocaliu font-bold text-base">{price}</span>
          </div>
          <p className="text-sm text-brand-maro/60 mb-5 leading-relaxed italic line-clamp-2">{desc}</p>
          <button onClick={handleClick} className="text-brand-portocaliu font-black text-[11px] uppercase tracking-[0.15em] hover:underline cursor-pointer transition-all">
            Customize Order
          </button>
        </div>
      </div>
    );
  }



  return (
    <div className="group bg-white/40 backdrop-blur-sm p-5 rounded-[3rem] border border-brand-maro/5 hover:bg-white hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
      <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6 shadow-inner">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      </div>
      <div className="px-3 text-left">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-2xl font-bold text-brand-maro tracking-tighter">{title}</h4>
          <span className="text-brand-portocaliu font-extrabold text-lg">{price}</span>
        </div>
        <p className="text-sm text-brand-maro/60 mb-8 leading-relaxed italic">{desc}</p>
        <button onClick={handleClick} className="w-full py-4 rounded-2xl border border-brand-portocaliu/20 text-brand-portocaliu font-bold text-xs uppercase tracking-[0.2em] hover:bg-brand-portocaliu hover:text-white transition-all duration-300 cursor-pointer shadow-sm">
          View Details
        </button>
      </div>
    </div>
  );
}