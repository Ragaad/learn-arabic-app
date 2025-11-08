
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-cyan-600 shadow-md text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-2xl md:text-4xl font-bold tracking-wider">
                    ☀️ لغتي العربية الجميلة
                </h1>
                <div className="text-2xl">📚</div>
            </div>
        </header>
    );
};

export default Header;
