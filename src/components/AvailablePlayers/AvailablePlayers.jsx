'use client';
import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';


const AvailablePlayers = ({ playerPromise, setAvailableBalance, selectedNewPlayers, setSelectedNewPlayers, availableBalance }) => {

    const playersData = use(playerPromise);

    return (
        <div className='w-10/12 mx-auto grid lg:grid-cols-3 gap-6 mt-6'>
            {
                playersData.map(player => <PlayerCard availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} selectedNewPlayers={selectedNewPlayers} setSelectedNewPlayers={setSelectedNewPlayers} player={player}></PlayerCard>)

            }

        </div>
    );
};

export default AvailablePlayers;