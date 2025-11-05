import React, { useState, useCallback } from 'react';
import { BRAWLERS_DATA, CLUB_DATA, GEM_PACKS, PLAYER_DATA, VICTORIES_DATA } from './constants';
import Header from './components/Header';
import LiveTicker from './components/LiveTicker';
import GemSelector from './components/GemSelector';
import BrawlerBot from './components/BrawlerBot';
import StatsGrid from './components/StatsGrid';
import ClubInfo from './components/ClubInfo';
import BrawlersList from './components/BrawlersList';
import OfferModal from './components/OfferModal';

declare global {
    interface Window {
        confetti: any;
    }
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGemAmount, setSelectedGemAmount] = useState<number | null>(null);

  const handleGemSelect = useCallback((amount: number) => {
    setSelectedGemAmount(amount);
    setIsModalOpen(true);
    if (window.confetti) {
        window.confetti({
            particleCount: 150,
            spread: 180,
            origin: { y: 0.6 }
        });
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <div className="bg-gradient-to-b from-[#1a2a5a] via-[#0e1a3d] to-[#050c21] min-h-screen text-white overflow-x-hidden">
      <div className="container mx-auto px-4 py-4">
        
        <LiveTicker />
        
        <main className="space-y-8">
          <Header player={PLAYER_DATA} />
          <GemSelector gemPacks={GEM_PACKS} onSelect={handleGemSelect} />
          <BrawlerBot brawlerName={BRAWLERS_DATA[0].name} brawlerImage={BRAWLERS_DATA[0].imageUrl} playerName={PLAYER_DATA.name}/>
          <StatsGrid victories={VICTORIES_DATA} />
          <ClubInfo club={CLUB_DATA} />
          <BrawlersList brawlers={BRAWLERS_DATA} />
        </main>
      </div>

      <OfferModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        gemAmount={selectedGemAmount}
        playerName={PLAYER_DATA.name}
      />
    </div>
  );
}

export default App;
