import React from 'react';

const SelectedCard = ({ removeSelectedPlayer, player, selectedNewPlayers, setSelectedNewPlayers }) => {

    const handleRemove = () => {
        removeSelectedPlayer(player);
    }

    return (
        <div className='flex justify-between items-center border border-base-300 rounded-lg p-4 mb-4'>
            <div className='flex items-center'>
                <img className='rounded-full h-[50px] w-[50px] mr-4' src={player.player_image} />
                <div>
                    <h1 className='font-bold text-lg'>{player.player_name}</h1>
                    <h1 className=''>{player.playing_role}</h1>
                </div>
            </div>

            <div>
                <button onClick={handleRemove} className='btn btn-sm btn-error'>Remove</button>
            </div>

        </div>

    );
};

export default SelectedCard;