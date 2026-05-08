import React from 'react';
import Photo1 from '../../assets/bg-shadow.png'
import Photo2 from '../../assets/banner-main.png'

const Banner = ({ claimFreeCredit }) => {


    return (

        <div className='w-10/12 mx-auto mt-2 mb-10'>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-black via-black to-[#2a004d] flex flex-col items-center justify-center text-center h-full py-20 px-6">

                {/* Background Image (Optional) */}
                <img
                    src={Photo1}
                    alt="Banner Background"
                    className="absolute inset-0 w-full h-full "
                />

                {/* Cricket Logo (Top Center) */}
                <img
                    src={Photo2}
                    alt="Cricket Logo"
                    className="w-60 h-auto mb-6 z-10"
                />

                {/* Main Heading */}
                <h1 className="text-white text-3xl md:text-4xl font-bold leading-tight mb-4 z-10 px-4">
                    Assemble Your Dream XI
                </h1>

                {/* Subtitle */}
                <p className="text-white/90 text-2xl mb-10 z-10">
                    Beyond Boundaries Beyond Limits
                </p>

                {/* Yellow Button */}
                <button onClick={claimFreeCredit} className="bg-[#e7fe32] hover:bg-[#d4e82a] text-black font-bold text-xl px-12 py-4 rounded-2xl transition-all z-10" >
                    Claim Free Credit
                </button>

            </div>
        </div>
    );
};

export default Banner;