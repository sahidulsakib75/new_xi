import { Suspense, useState } from 'react'
import './App.css'
import Navbar from './components/NavBar/Navbar.jsx'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers.jsx'
import SelectedPlayers from './components/selectedPlayers/selectedPlayers.jsx'


 const fetchPlayers = () => {
    return fetch('/players.json')           
      .then(response => response.json())
      .then(data => {
          console.log(data);   
          return data;         
      });
};


function App() {
      const playerPromise = fetchPlayers();

  return (
    <>

      <Navbar></Navbar>
      <Suspense fallback={<span className="loading loading-infinity loading-xs"></span>}> <AvailablePlayers playerPromise={playerPromise}></AvailablePlayers> </Suspense>
    
      
      <SelectedPlayers></SelectedPlayers>


    </>
  )
}

export default App
