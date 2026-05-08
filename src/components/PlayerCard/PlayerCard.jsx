import React, { useState } from 'react';
import proPic from '../../assets/profile.png'
import { toast } from 'react-toastify';
import { useEffect } from 'react';
const PlayerCard = ({ player, availableBalance, setAvailableBalance, selectedNewPlayers, setSelectedNewPlayers }) => {

    const [isSelected, setIsSelected] = useState(false);

    useEffect(() => {
        const alreadySelected = selectedNewPlayers.some(p => p.player_name === player.player_name);
        setIsSelected(alreadySelected);
    }, [selectedNewPlayers, player.player_name]);

    const balanceUpdate = () => {
        if (selectedNewPlayers.some(p => p.player_name === player.player_name)) {
            return;
        }
        if (player.price > availableBalance) {
            toast(`You don't have enough balance! Need $${player.price} but you have $${availableBalance}`);
            return;
        }
        if (selectedNewPlayers.length >= 6) {
            toast('You can only select up to 6 players!');
            return;
        }
        setIsSelected(true);
        setAvailableBalance(availableBalance - player.price);

        setSelectedNewPlayers([...selectedNewPlayers, player]);
        toast.success(`${player.player_name} added to your team!`);


    };

    return (
        <div className="card bg-base-100  shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200">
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
                    <button disabled={isSelected} onClick={balanceUpdate} className="btn btn-primary btn-block ">
                        {isSelected === true ? "Selected" : "Choose Player"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;