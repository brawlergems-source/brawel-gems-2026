import React, { useState, useEffect } from 'react';

interface BrawlerBotProps {
    brawlerName: string;
    brawlerImage: string;
    playerName: string;
}

const BrawlerBot: React.FC<BrawlerBotProps> = ({ brawlerName, brawlerImage, playerName }) => {
    const [text, setText] = useState('');
    const fullText = `Greetings, ${playerName}! It's me, ${brawlerName}. Ready to gain an edge? Select a gem pack and let's prepare you for victory in the next brawl!`;

    useEffect(() => {
        let index = 0;
        setText('');
        const intervalId = setInterval(() => {
            if (index < fullText.length) {
                setText((prev) => prev + fullText.charAt(index));
                index++;
            } else {
                clearInterval(intervalId);
            }
        }, 30);
        return () => clearInterval(intervalId);
    }, [fullText]);

    return (
        <div className="flex items-end space-x-2 md:space-x-4 p-4">
            <img src={brawlerImage} alt={brawlerName} className="w-24 h-24 md:w-32 md:h-32 object-contain self-end flex-shrink-0" />
            <div className="relative bg-slate-700 rounded-xl rounded-bl-none p-4 w-full border border-slate-600">
                <p className="text-slate-200 text-sm md:text-base min-h-[60px]">{text}<span className="animate-ping">|</span></p>
                <div className="absolute bottom-0 left-0 -translate-x-full w-4 h-4 bg-slate-700" style={{ clipPath: 'polygon(100% 100%, 100% 0, 0 100%)' }}></div>
                 <div className="absolute bottom-[-1px] left-[-5px] w-4 h-4 bg-slate-600" style={{ clipPath: 'polygon(100% 100%, 100% 0, 0 100%)', zIndex: -1 }}></div>
            </div>
        </div>
    );
};

export default BrawlerBot;