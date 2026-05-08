import React, { useState } from 'react';
import NavImg from '../../assets/logo.png';
import dolPng from '../../assets/coin.png';

const Navbar = ({ availableBalance }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div>
            <div className="navbar w-10/12 mx-auto">
                <div className="flex-1">
                    <img className="h-10 w-10" src={NavImg} alt="Logo" />
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex justify-end gap-8 mr-8 flex-1">
                    <li><a>Home</a></li>
                    <li><a>Fixtures</a></li>
                    <li><a>Team</a></li>
                    <li><a>Schedule</a></li>
                </ul>

                {/* Coin Balance */}
                <div className="flex mr-4 border border-gray-300 rounded-lg px-3 py-1 items-center">
                    <span className="mr-2">{availableBalance}</span>
                    <span className="mr-2">Coin</span>
                    <img className="h-5 w-5" src={dolPng} alt="Coin" />
                </div>

                {/* Mobile Hamburger */}
                <button 
                    className="md:hidden text-3xl"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? '✕' : '☰'}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-base-100 border-t w-full">
                    <ul className="flex flex-col py-4 text-center text-lg">
                        <li className="py-3"><a>Home</a></li>
                        <li className="py-3"><a>Fixtures</a></li>
                        <li className="py-3"><a>Team</a></li>
                        <li className="py-3"><a>Schedule</a></li>
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Navbar;