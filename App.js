import logo from './logo.svg';
import './App.css';
import NavBar from './components/NavBar';
import React from 'react'
import Box from './components/Box';
import Reasons from './components/Reasons';
import FAQ from './components/FAQ';
function App() {
  return (
    <>
     
      <NavBar/>
      <Box/>
      <Reasons/>
      <FAQ/>
    </>
    
  );
}

export default App;
