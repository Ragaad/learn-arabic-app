import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ArabicLetter, GeminiWord } from './types';
import { ARABIC_ALPHABET } from './constants';
import { askAboutLetter, askForOneNewWord } from './services/geminiService';
import AlphabetGrid from './components/AlphabetGrid';
import Header from './components/Header';
import TracingModal from './components/TracingModal';
import Avatar from './components/Avatar';

const App: React.FC = () => {
    const [selectedLetter, setSelectedLetter] = useState<ArabicLetter | null>(null);
    const [geminiResponse, setGeminiResponse] = useState<GeminiWord[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [changingWordIndex, setChangingWordIndex] = useState<number | null>(null);
    const [error, setError] = useState<string>('');
    const [avatarPosition, setAvatarPosition] = useState({ top: -100, left: -100, opacity: 0 });

    const letterCardRefs = useRef(new Map<string, HTMLDivElement | null>());
    const mainRef = useRef<HTMLElement | null>(null);

    const setLetterRef = (letter: string, el: HTMLDivElement | null) => {
        letterCardRefs.current.set(letter, el);
    };

    const moveAvatarToLetter = useCallback((letterKey: string) => {
        const cardEl = letterCardRefs.current.get(letterKey);
        const mainEl = mainRef.current;

        if (cardEl && mainEl) {
            const cardRect = cardEl.getBoundingClientRect();
            const mainRect = mainEl.getBoundingClientRect();

            const top = cardRect.top - mainRect.top + cardRect.height / 2;
            const left = cardRect.left - mainRect.left + cardRect.width / 2;
            
            setAvatarPosition({ top, left, opacity: 1 });
        }
    }, []);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (ARABIC_ALPHABET.length > 0) {
                moveAvatarToLetter(ARABIC_ALPHABET[0].letter);
            }
        }, 100); 

        return () => clearTimeout(timeoutId);
    }, [moveAvatarToLetter]);

    const handleSelectLetter = (letter: ArabicLetter) => {
        moveAvatarToLetter(letter.letter);
        // A small delay to let the user see the avatar move before the modal pops up
        setTimeout(() => {
            setSelectedLetter(letter);
            setGeminiResponse([]);
            setError('');
        }, 300);
    };

    const handleCloseModal = () => {
        setSelectedLetter(null);
    };

    const handleAskGemini = useCallback(async (letter: string) => {
        setIsLoading(true);
        setError('');
        setGeminiResponse([]);
        try {
            const response = await askAboutLetter(letter);
            setGeminiResponse(response);
        } catch (err) {
            setError('عذرًا، حدث خطأ ما. حاول مرة أخرى.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleChangeWord = useCallback(async (indexToChange: number) => {
        if (!selectedLetter) return;
        setChangingWordIndex(indexToChange);
        setError('');
        try {
            const existingWords = geminiResponse.map(w => w.word);
            const newWordData = await askForOneNewWord(selectedLetter.letter, existingWords);
            setGeminiResponse(prev => {
                const newResponse = [...prev];
                newResponse[indexToChange] = newWordData;
                return newResponse;
            });
        } catch(err) {
            setError('لم نتمكن من تغيير الكلمة. حاول مرة أخرى.');
            console.error(err);
        } finally {
            setChangingWordIndex(null);
        }

    }, [geminiResponse, selectedLetter]);


    return (
        <div className="min-h-screen bg-amber-50 text-slate-800">
            <Header />
            <main ref={mainRef} className="container mx-auto p-4 md:p-8 relative">
                <Avatar position={avatarPosition} />
                <p className="text-center text-lg md:text-2xl text-cyan-700 mb-8">
                    أهلاً بك في عالم الحروف! اضغط على أي حرف لتتعلمه.
                </p>
                <AlphabetGrid 
                    letters={ARABIC_ALPHABET} 
                    onSelectLetter={handleSelectLetter}
                    setLetterRef={setLetterRef}
                />
            </main>
            {selectedLetter && (
                <TracingModal
                    letter={selectedLetter}
                    onClose={handleCloseModal}
                    onAskGemini={handleAskGemini}
                    geminiResponse={geminiResponse}
                    isLoading={isLoading}
                    error={error}
                    onChangeWord={handleChangeWord}
                    changingWordIndex={changingWordIndex}
                />
            )}
        </div>
    );
};

export default App;