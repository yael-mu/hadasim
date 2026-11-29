// import { useState } from 'react';
import './App.css';
import ClearWithState from './components/ClearWithState';
import CounterHistory from './components/CounterHistory';
import Parent from './components/Parent';
import Timer from './components/Timer';

function App() {

 

  return <>
  <ClearWithState/>
  <Parent/>
    <CounterHistory/>
    <Timer/>
  </>
}

export default App;
