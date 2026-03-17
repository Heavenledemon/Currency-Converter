import React from 'react'
import MultiExchange from './components/MultiExchange'
import Static from './components/Static'
import Navbar from './components/Navbar'
// import NetExchange from './components/NetExchange'

const App = () => {
  return (
    <>
      <Navbar />
      <Static />
      <MultiExchange />
      {/* <NetExchange /> */}
    </>
  )
}

export default App