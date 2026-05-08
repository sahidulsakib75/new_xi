import React from 'react';
import Logo from '../../assets/logo.png';
import Photo1 from '../../assets/bg-shadow.png';

const Footer = () => {
    return (
        <footer className="bg-[#0f0f1a] text-white pt-30 pb-8 mt-50">

            {/* Newsletter Section */}
            <div className=" mx-auto mb-16 relative">
                <div className="w-full lg:w-7/12 bg-white border border-white/10 rounded-3xl lg:p-10 text-center  absolute -top-70 left-1/2 transform -translate-x-1/2"

                    style={{
                        backgroundImage: `url(${Photo1})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                    }}>
                    <h2 className="text-3xl font-bold mb-2 text-black mx-auto mt-6">Subscribe to our Newsletter</h2>
                    <p className="w-8/12 text-lg text-gray-800 mx-auto mb-6 text-black">Get the latest updates and news right in your inbox!</p>

                    <div className="lg:flex justify-center gap-4 max-w-md mx-auto">
                        <input 
                            type="email"
                            placeholder="Enter your email"
                            className="input input-bordered border-1 border-gray-400 text-white placeholder-gray-400 lg:w-full w-8/12 mb-2 focus:outline-none focus:border-[#e7fe32] py-3 lg:px-6"
                        />
                        <button className="btn bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold px-10 hover:scale-105 transition mb-6">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Logo Center */}
            <div className="lg:flex justify-center mb-12">
                <img src={Logo} alt="Cricket Logo" className="h-28" />
            </div>

            {/* Main Footer Content */}
            <div className="w-10/12 mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

                {/* About Us */}
                <div>
                    <h3 className="font-bold text-lg mb-4">About Us</h3>
                    <p className="text-gray-400 leading-relaxed">
                        We are a passionate team dedicated to providing the best services to our customers.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                    <ul className="space-y-3 text-gray-400">
                        <li><a href="#" className="hover:text-[#e7fe32] transition">Home</a></li>
                        <li><a href="#" className="hover:text-[#e7fe32] transition">Services</a></li>
                        <li><a href="#" className="hover:text-[#e7fe32] transition">About</a></li>
                        <li><a href="#" className="hover:text-[#e7fe32] transition">Contact</a></li>
                    </ul>
                </div>

                {/* Subscribe */}
                <div>
                    <h3 className="font-bold text-lg mb-4">Subscribe</h3>
                    <p className="text-gray-400 mb-5">Subscribe to our newsletter for the latest updates.</p>

                    <div className="flex gap-3">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="input input-bordered bg-white/10 border-white/30 text-white placeholder-gray-400 w-full py-3"
                        />
                        <button className="btn bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold px-8">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/10 mt-10 pt-8">
                <div className="w-10/12 mx-auto text-center text-gray-500">
                    ©2024 Your Company All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;