import React, { useState } from 'react';
import { ArabicLetter } from '../types';
import { generateSpeechForWord } from '../services/geminiService';
import { getAudioContext, decode, decodeAudioData } from '../utils/audio';


interface LetterCardProps {
    letter: ArabicLetter;
    onSelect: () => void;
    setRef: (el: HTMLDivElement | null) => void;
}

const LetterCard: React.FC<LetterCardProps> = ({ letter, onSelect, setRef }) => {
    const [isAudioLoading, setIsAudioLoading] = useState(false);

    const handleCardClick = () => {
        try {
            const audio = new Audio(letter.soundUrl);
            audio.play().catch(e => console.error("Error playing sound:", e));
        } catch(e) {
            console.error("Could not play audio", e);
        }
        onSelect();
    };

    const handlePlayWordSound = async (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent modal from opening
        if (isAudioLoading) return;
        setIsAudioLoading(true);
        try {
            const b64Audio = await generateSpeechForWord(letter.exampleWord);
            const audioBytes = decode(b64Audio);
            const audioContext = getAudioContext();
            const audioBuffer = await decodeAudioData(audioBytes, audioContext);

            const source = audioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContext.destination);
            source.start();
        } catch (err) {
            console.error("Failed to play word sound:", err);
            alert('عفواً، لم نتمكن من تشغيل الصوت.');
        } finally {
            setIsAudioLoading(false);
        }
    };

    return (
        <div 
            ref={setRef}
            onClick={handleCardClick}
            className="group bg-white rounded-2xl border-4 border-cyan-200 shadow-lg p-4 flex flex-col items-center justify-between gap-2 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-cyan-500 hover:-translate-y-2"
            role="button"
            aria-label={`Learn about the letter ${letter.name}`}
        >
            <img 
                src={letter.imageUrl} 
                alt={letter.exampleWord}
                className="w-24 h-24 object-contain"
            />
            <div className="text-center">
                <h2 className="text-5xl md:text-6xl font-black text-slate-700 group-hover:text-cyan-600 transition-colors">
                    {letter.letter}
                </h2>
                <div className="flex items-center justify-center gap-2 mt-1">
                    <p className="text-lg text-amber-600 font-bold">{letter.exampleWord}</p>
                    <button 
                        onClick={handlePlayWordSound}
                        disabled={isAudioLoading}
                        className="p-1 rounded-full text-slate-400 hover:bg-amber-100 hover:text-amber-600 transition-colors disabled:opacity-50 disabled:cursor-wait"
                        aria-label={`تشغيل صوت كلمة ${letter.exampleWord}`}
                        title={`تشغيل صوت كلمة ${letter.exampleWord}`}
                    >
                        {isAudioLoading ? (
                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LetterCard;