import React from 'react';
import { PlayerStats } from '../types';

interface HeaderProps {
  player: PlayerStats;
}

const Header: React.FC<HeaderProps> = ({ player }) => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700 shadow-lg">
      <div className="flex items-center space-x-4">
        <img src={player.iconUrl} alt="Player Icon" className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-yellow-400" />
        <div className="flex-grow">
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wider font-lilita">{player.name}</h1>
          <p className="text-sm text-slate-400">{player.tag}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 text-center">
        <div className="bg-slate-900/50 p-3 rounded-lg">
          <div className="flex items-center justify-center space-x-2">
            <img src="https://i.postimg.cc/50vx1yK0/icon-trophy-medium-1.png" alt="Trophies" className="w-6 h-6" />
            <span className="text-xl font-bold text-yellow-400">{player.trophies.toLocaleString()}</span>
          </div>
          <p className="text-xs text-slate-400 font-semibold tracking-widest">TROPHIES</p>
        </div>
        <div className="bg-slate-900/50 p-3 rounded-lg">
          <div className="flex items-center justify-center space-x-2">
            <img src="https://i.postimg.cc/g2JmjNt1/icon-player-level.png" alt="Level" className="w-6 h-6" />
            <span className="text-xl font-bold text-cyan-400">{player.level}</span>
          </div>
          <p className="text-xs text-slate-400 font-semibold tracking-widest">LEVEL</p>
        </div>
      </div>
    </header>
  );
};

export default Header;