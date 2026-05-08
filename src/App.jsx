import { Suspense, useState } from 'react'
import './App.css'
import Navbar from './components/NavBar/Navbar.jsx'
import Banner from './components/Banner/Banner.jsx'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers.jsx'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers.jsx'
import Footer from './components/Footer/Footer.jsx'
import { ToastContainer, toast } from 'react-toastify';


const fetchPlayers = () => {
  return fetch('/players.json')
    .then(response => response.json())
    .then(data => new Promise(resolve => {
      setTimeout(() => resolve(data), 3000);
    }));
};
const playerPromise = fetchPlayers();

function App() {

  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(9999999);
  const [selectedNewPlayers, setSelectedNewPlayers] = useState([]);
  const removeSelectedPlayer = (p) => {
    setSelectedNewPlayers(selectedNewPlayers.filter(pl => pl.player_name !== p.player_name));
    setAvailableBalance(availableBalance + p.price);
    toast.info(`${p.player_name} removed from your team!`);
  };
  const claimFreeCredit = () => {
    setAvailableBalance(prev => prev + 1000000);
    toast.success("1000000 Coins Added Successfully!");
  };


  return (
    <>

      <Navbar availableBalance={availableBalance}></Navbar>
      <Banner claimFreeCredit={claimFreeCredit}></Banner>

      <div className='w-10/12 mx-auto lg:flex justify-between'>
        <div>
          <h1 className='font-bold text-2xl mb-4 text-center'>
            {toggle === true ? 'Available Players' : `Selected Players (${selectedNewPlayers.length}/6)`}
          </h1>
        </div>
        <div className='flex justify-center'>
          <button onClick={() => setToggle(true)} className={`p-3 border-1 border-gray-400 border-r-0 rounded-l-xl ${toggle === true ? 'bg-[#e7fe32]' : ''}`}>Available</button>
          <button onClick={() => setToggle(false)} className={`p-3 border-1 border-gray-400 border-l-0 rounded-r-xl ${toggle === false ? 'bg-[#e7fe32]' : ''}`}>Selected
            <span> ({selectedNewPlayers.length})</span>
          </button>
        </div>
      </div>
      {
        toggle === true ? <Suspense fallback=
          {<div className="flex justify-center items-center min-h-[70vh]">
            <div className="text-center">
              <span className="loading loading-infinity text-[#e7fe32]" style={{ width: '120px', height: '120px' }}></span>
              <p className="mt-6 text-xl font-semibold">Loading Available Players...</p>
            </div>
          </div>}>
          <AvailablePlayers selectedNewPlayers={selectedNewPlayers} setSelectedNewPlayers={setSelectedNewPlayers} setAvailableBalance={setAvailableBalance} availableBalance={availableBalance} playerPromise={playerPromise}></AvailablePlayers>
        </Suspense> : <SelectedPlayers removeSelectedPlayer={removeSelectedPlayer} selectedNewPlayers={selectedNewPlayers} setSelectedNewPlayers={setSelectedNewPlayers} setToggle={setToggle}></SelectedPlayers>
      }
      <Footer></Footer>
      <ToastContainer />

    </>
  );
}
export default App