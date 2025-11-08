import React from 'react';
import { ArabicLetter } from '../types';
import LetterCard from './LetterCard';

interface AlphabetGridProps {
    letters: ArabicLetter[];
    onSelectLetter: (letter: ArabicLetter) => void;
    setLetterRef: (letter: string, el: HTMLDivElement | null) => void;
}

const AlphabetGrid: React.FC<AlphabetGridProps> = ({ letters, onSelectLetter, setLetterRef }) => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-6">
            {letters.map((letter) => (
                <LetterCard 
                    key={letter.name} 
                    letter={letter} 
                    onSelect={() => onSelectLetter(letter)}
                    setRef={(el) => setLetterRef(letter.letter, el)}
                />
            ))}
        </div>
    );
};

export default AlphabetGrid;