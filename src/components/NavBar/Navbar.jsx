import React from 'react';
import NavImg from '../../assets/logo.png'
import dolPng from '../../assets/coin.png'

const Navbar = () => {
    return (
        <div>
            <div className="navbar w-10/12 mx-auto">
                <div className="flex-1">
                    <img className="h-10 w-10" src={NavImg} alt="Logo" />
                </div>
                <div className="flex mr-4">
                    <span className="mr-2">0</span>
                    <span className="mr-2">Coin</span>
                    <img className="h-5 w-5" src={dolPng} alt="Coin" />
                </div>
            </div>
        </div>
    );
};

export default Navbar;