import React, { useState, useEffect, useRef } from 'react';

interface BrawlerBotProps {
    brawlerName: string;
    brawlerImage: string;
    playerName: string;
    message?: string | null;
}

const BrawlerBot: React.FC<BrawlerBotProps> = ({ brawlerName, brawlerImage, playerName, message }) => {
    const [text, setText] = useState('');
    const defaultText = `Greetings, ${playerName}! It's me, ${brawlerName}. Ready to gain an edge? Select a gem pack and let's prepare you for victory in the next brawl!`;
    const fullText = message || defaultText;

    const timerRef = useRef<number | null>(null);
    const runIdRef = useRef(0);

    useEffect(() => {
        // Cancel any previous typing
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }

        setText('');
        runIdRef.current += 1;
        const currentRunId = runIdRef.current;
        const textToType = fullText;

        let index = 0;
        const typeNext = () => {
            // If a new run started, abort this one
            if (runIdRef.current !== currentRunId) return;

            if (index < textToType.length) {
                // Build text from scratch based on index, don't rely on prev state
                setText(textToType.substring(0, index + 1));
                index += 1;
                timerRef.current = window.setTimeout(typeNext, 30);
            }
        };

        // small kick-off delay so cleanup between StrictMode mounts doesn't overlap
        timerRef.current = window.setTimeout(typeNext, 30);

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }
            // Bump run id to invalidate any in-flight callbacks
            runIdRef.current += 1;
        };
    }, [fullText]);

    return (
        <div className="flex items-end space-x-2 md:space-x-4 p-4">
            <img src={brawlerImage} alt={brawlerName} className="w-24 h-24 md:w-32 md:h-32 object-contain self-end flex-shrink-0" />
            <div className="relative bg-slate-700 rounded-xl rounded-bl-none p-4 w-full border border-slate-600">
                <p className="text-slate-200 text-lg md:text-base min-h-[60px] whitespace-pre-line">{text}<span className="animate-ping">|</span></p>
                <div className="absolute bottom-0 left-0 -translate-x-full w-4 h-4 bg-slate-700" style={{ clipPath: 'polygon(100% 100%, 100% 0, 0 100%)' }}></div>
                 <div className="absolute bottom-[-1px] left-[-5px] w-4 h-4 bg-slate-600" style={{ clipPath: 'polygon(100% 100%, 100% 0, 0 100%)', zIndex: -1 }}></div>
            </div>
        </div>
    );
};

export default BrawlerBot;