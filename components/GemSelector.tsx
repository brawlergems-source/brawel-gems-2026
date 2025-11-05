import React from 'react';
import { GemPack } from '../types';

interface GemSelectorProps {
  gemPacks: GemPack[];
  onSelect: (amount: number) => void;
}

const GemSelector: React.FC<GemSelectorProps> = ({ gemPacks, onSelect }) => {
  //return <></>
  return (
    <div className="bg-[#3e62c2] rounded-2xl p-4 sm:p-6 border-4 border-black shadow-[inset_0_5px_15px_rgba(0,0,0,0.2)]">
      <h2 
        className="text-center text-3xl md:text-4xl font-bold mb-6 text-white font-lilita tracking-wider"
        style={{ textShadow: '0 3px #1e3a8a' }}
      >
        GEM PACKS
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6">
        {gemPacks.map((pack) => (
          <button
            key={pack.amount}
            onClick={() => onSelect(pack.amount)}
            className="group transition-transform duration-300 transform focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-[#3e62c2] focus:ring-cyan-400 focus:z-10 rotate-[-3deg] hover:rotate-0 hover:scale-105"
            aria-label={`Select ${pack.amount} gems`}
          >
            <img 
                src={pack.imageUrl} 
                alt={`${pack.amount} Gems`} 
                className="w-full h-auto"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default GemSelector;