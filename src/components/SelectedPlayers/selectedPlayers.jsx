import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const SelectedPlayers = ({ removeSelectedPlayer, selectedNewPlayers = [], setSelectedNewPlayers, setToggle }) => {

    return (
        <div className="w-10/12 mx-auto mt-8">
            {selectedNewPlayers.map(player => (
                <SelectedCard removeSelectedPlayer={removeSelectedPlayer} player={player} selectedNewPlayers={selectedNewPlayers} setSelectedNewPlayers={setSelectedNewPlayers} />
            ))}



            <div className="mt-10 flex justify-center">
                <button onClick={() => setToggle(true)}
                    className="btn btn-wide bg-[#e7fe32] hover:bg-[#d4e82a] text-black font-bold text-lg py-3"
                >
                    Add More Player
                </button>
            </div>



        </div>

    );
};

export default SelectedPlayers;