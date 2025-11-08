import React, { useState, useEffect } from 'react';
import { GeminiWord } from '../types';
import { generateImageForWord, generateSpeechForWord } from '../services/geminiService';
import { getAudioContext, decode, decodeAudioData } from '../utils/audio';

interface WordCardProps {
    wordData: GeminiWord;
    onChangeWord: () => void;
    isChanging: boolean;
}

const WordCard: React.FC<WordCardProps> = ({ wordData, onChangeWord, isChanging }) => {
    const [imageUrl, setImageUrl] = useState<string>('');
    const [isImageLoading, setIsImageLoading] = useState<boolean>(true);
    const [imageError, setImageError] = useState<string>('');
    const [isAudioLoading, setIsAudioLoading] = useState<boolean>(false);

    useEffect(() => {
        let isCancelled = false;
        const fetchImage = async () => {
            if (!wordData.imagePrompt) return;
            setIsImageLoading(true);
            setImageError('');
            setImageUrl('');
            try {
                const url = await generateImageForWord(wordData.imagePrompt);
                if (!isCancelled) {
                    setImageUrl(url);
                }
            } catch (err) {
                if (!isCancelled) {
                    setImageError('لم نتمكن من تحميل الصورة.');
                    console.error(err);
                }
            } finally {
                if (!isCancelled) {
                    setIsImageLoading(false);
                }
            }
        };

        fetchImage();
        
        return () => {
            isCancelled = true;
        };
    }, [wordData.imagePrompt]);

    const handlePlaySound = async () => {
        if (isAudioLoading) return;
        setIsAudioLoading(true);
        try {
            const b64Audio = await generateSpeechForWord(wordData.word);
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
        <div className="bg-amber-100 p-3 rounded-lg shadow-inner relative overflow-hidden">
            { isChanging && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10 backdrop-blur-sm">
                    <svg className="animate-spin h-8 w-8 text-cyan-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
            )}
            <div className="flex items-start gap-4">
                <div className="w-24 h-24 bg-amber-200 rounded-md flex-shrink-0 flex items-center justify-center overflow-hidden border border-amber-300">
                    {isImageLoading && (
                        <div className="w-full h-full bg-gray-300 animate-pulse"></div>
                    )}
                    {imageError && !isImageLoading && (
                         <div className="text-center text-red-500 text-xs p-1">{imageError}</div>
                    )}
                    {imageUrl && !isImageLoading && (
                        <img src={imageUrl} alt={wordData.word} className="w-full h-full object-cover" />
                    )}
                </div>
                <div className="flex-grow">
                    <div className="flex justify-between items-start">
                         <div className="flex items-center gap-2">
                             <h4 className="text-2xl font-bold text-cyan-800">{wordData.word}</h4>
                             <button
                                onClick={handlePlaySound}
                                disabled={isAudioLoading}
                                className="p-1 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors disabled:opacity-50 disabled:cursor-wait"
                                aria-label={`تشغيل صوت كلمة ${wordData.word}`}
                                title={`تشغيل صوت كلمة ${wordData.word}`}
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
                        <button 
                            onClick={onChangeWord} 
                            disabled={isChanging}
                            className="p-1.5 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="تغيير الكلمة والصورة"
                            title="تغيير الكلمة والصورة"
                        >
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.664 0l3.181-3.183m-4.991-2.695v-4.992m0 0h-4.992m4.992 0l-3.181-3.183a8.25 8.25 0 00-11.664 0l-3.181 3.183" />
                            </svg>
                        </button>
                    </div>
                    <p className="text-slate-600 text-sm italic">({wordData.translation})</p>
                    <p className="mt-1 text-slate-700 leading-tight">{wordData.sentence}</p>
                </div>
            </div>
        </div>
    );
};

export default WordCard;
