import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ArabicLetter, GeminiWord } from '../types';
import WordCard from './WordCard';

interface TracingModalProps {
    letter: ArabicLetter;
    onClose: () => void;
    onAskGemini: (letter: string) => void;
    geminiResponse: GeminiWord[];
    isLoading: boolean;
    error: string;
    onChangeWord: (index: number) => void;
    changingWordIndex: number | null;
}

const COLORS = ['#0891b2', '#EF4444', '#3B82F6', '#22C55E', '#EAB308', '#EC4899', '#1F2937']; // Cyan, Red, Blue, Green, Yellow, Pink, Black

const TracingModal: React.FC<TracingModalProps> = ({ letter, onClose, onAskGemini, geminiResponse, isLoading, error, onChangeWord, changingWordIndex }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [strokeColor, setStrokeColor] = useState(COLORS[0]);

    const prepareCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const { width, height } = canvas.getBoundingClientRect();
        canvas.width = width * 2; // for high DPI displays
        canvas.height = height * 2;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        const context = canvas.getContext('2d');
        if (!context) return;
        
        context.scale(2, 2);
        context.lineCap = 'round';
        context.strokeStyle = strokeColor;
        context.lineWidth = 15;
        contextRef.current = context;

        // Draw the placeholder letter
        context.font = '200px Cairo, sans-serif';
        context.fillStyle = '#e5e7eb'; // gray-200
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(letter.letter, width / 2, height / 2);

    }, [letter, strokeColor]);

    useEffect(() => {
        prepareCanvas();
        
        const handleResize = () => prepareCanvas();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [prepareCanvas]);

    useEffect(() => {
        if (contextRef.current) {
            contextRef.current.strokeStyle = strokeColor;
        }
    }, [strokeColor]);

    const getCoords = (event: React.MouseEvent | React.TouchEvent): { x: number; y: number } => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };
        const rect = canvas.getBoundingClientRect();

        if (event.nativeEvent instanceof MouseEvent) {
            return {
                x: event.nativeEvent.clientX - rect.left,
                y: event.nativeEvent.clientY - rect.top,
            };
        }
        if (event.nativeEvent instanceof TouchEvent) {
            return {
                x: event.nativeEvent.touches[0].clientX - rect.left,
                y: event.nativeEvent.touches[0].clientY - rect.top,
            };
        }
        return { x: 0, y: 0 };
    };

    const startDrawing = (event: React.MouseEvent | React.TouchEvent) => {
        if (event.nativeEvent instanceof TouchEvent) {
            event.preventDefault();
        }
        const context = contextRef.current;
        if (!context) return;
        const { x, y } = getCoords(event);
        context.beginPath();
        context.moveTo(x, y);
        setIsDrawing(true);
    };

    const stopDrawing = () => {
        const context = contextRef.current;
        if (!context) return;
        context.closePath();
        setIsDrawing(false);
    };

    const draw = (event: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawing) return;
        if (event.nativeEvent instanceof TouchEvent) {
            event.preventDefault();
        }
        const context = contextRef.current;
        if (!context) return;
        const { x, y } = getCoords(event);
        context.lineTo(x, y);
        context.stroke();
    };
    
    const clearCanvas = () => {
       prepareCanvas();
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden" onClick={(e) => e.stopPropagation()}>
                <div className="w-full md:w-1/2 p-6 flex flex-col bg-slate-50">
                    <h2 className="text-4xl font-black text-center mb-4 text-cyan-700">ارسم حرف ({letter.letter})</h2>
                    <div className="flex-grow aspect-square w-full rounded-lg bg-gray-100 border-4 border-dashed border-gray-300 overflow-hidden">
                         <canvas
                            ref={canvasRef}
                            className="w-full h-full cursor-crosshair"
                            onMouseDown={startDrawing}
                            onMouseUp={stopDrawing}
                            onMouseOut={stopDrawing}
                            onMouseMove={draw}
                            onTouchStart={startDrawing}
                            onTouchEnd={stopDrawing}
                            onTouchMove={draw}
                         />
                    </div>
                     <div className="flex justify-center items-center gap-3 my-4">
                        {COLORS.map((color) => (
                            <button
                                key={color}
                                type="button"
                                onClick={() => setStrokeColor(color)}
                                className={`w-8 h-8 md:w-10 md:h-10 rounded-full transition-transform hover:scale-110 border-2 ${strokeColor === color ? 'ring-2 ring-offset-2 ring-cyan-500 border-white' : 'border-gray-300'}`}
                                style={{ backgroundColor: color }}
                                aria-label={`Select color ${color}`}
                            />
                        ))}
                    </div>
                    <button onClick={clearCanvas} className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                        مسح
                    </button>
                </div>
                <div className="w-full md:w-1/2 p-6 flex flex-col overflow-hidden">
                     <div className="flex-grow flex flex-col min-h-0">
                        <h3 className="text-2xl font-bold mb-4 text-slate-800 flex-shrink-0">كلمات تبدأ بحرف ({letter.letter})</h3>
                        <button 
                            onClick={() => onAskGemini(letter.letter)} 
                            disabled={isLoading || changingWordIndex !== null}
                            className="w-full bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg mb-4 hover:bg-cyan-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 flex-shrink-0"
                        >
                             {isLoading ? (
                                <>
                                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                 لحظة من فضلك...
                                </>
                            ) : "✨ اسأل الذكاء الاصطناعي عن كلمات جديدة"}
                        </button>
                        <div className="bg-amber-50 p-4 rounded-lg flex-grow overflow-y-auto">
                            {error && <p className="text-red-500 text-center py-4">{error}</p>}
                            
                            {!isLoading && geminiResponse.length === 0 && !error && (
                                <div className="text-center text-slate-500 pt-8">
                                    <p>اضغط على الزر ✨ لتطلب من الذكاء الاصطناعي كلمات وصور جديدة!</p>
                                </div>
                            )}

                            {!isLoading && geminiResponse.length > 0 && (
                                <div className="space-y-4">
                                    {geminiResponse.map((wordData, index) => (
                                        <WordCard 
                                            key={wordData.word + index}
                                            wordData={wordData}
                                            onChangeWord={() => onChangeWord(index)}
                                            isChanging={changingWordIndex === index}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <button onClick={onClose} className="mt-4 w-full bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg transition-colors flex-shrink-0">
                        إغلاق
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TracingModal;