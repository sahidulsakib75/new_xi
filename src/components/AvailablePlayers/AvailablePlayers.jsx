'use client';
import React, { use } from 'react';
import proPic from '../../assets/profile.png'

const AvailablePlayers = ({ playerPromise }) => {

    const playersData = use(playerPromise);

    console.log(playersData);

    return (
        <div className='w-10/12 mx-auto'>
            {
                playersData.map(player => <div className="card bg-base-100 w-96 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200">
                    <figure className="px-4 pt-4">
                        <img
                            src={player.player_image}
                            alt="Player"
                            className="rounded-xl w-full h-64 object-cover"
                        />
                    </figure>

                    <div className="card-body pt-4 pb-6">
                        <div className="flex items-center gap-3">
                            <img className="w-9 h-9 bg-base-300 rounded-full object-cover flex-shrink-0" src={proPic} alt="Player" />
                            <h2 className="card-title text-2xl font-bold">{player.player_name}</h2>
                        </div>

                        {/* Country & Role */}
                        <div className="flex items-center justify-between mt-1">
                            <div>
                                <span className="font-medium">{player.player_country}</span>

                            </div>
                            <div className="">{player.playing_role}</div>
                        </div>

                        <div className="divider my-2"></div>

                        {/* Rating */}
                        <div className="flex justify-between items-center">
                            <span className="font-medium">Rating</span>
                            <span className="text-lg font-bold">{player.rating}</span>
                        </div>

                        {/* Batting Style */}

                        <div className=''>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium">Batting</span>
                                <span>{player.batting_style}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-medium">Bowling</span>
                                <span>{player.bowling_style}</span>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="flex justify-between items-center mt-2">
                            <span className="font-medium">Price</span>
                            <span className="text-xl font-bold text-primary">${player.price}</span>
                        </div>

                        {/* Choose Button */}
                        <div className="card-actions mt-6">
                            <button className="btn btn-primary btn-block">
                                Choose Player
                            </button>
                        </div>
                    </div>
                </div>)

            }

        </div>
    );
};

export default AvailablePlayers;