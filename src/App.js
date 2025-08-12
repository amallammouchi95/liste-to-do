import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Header from './components/Header'
import Todoliste from './components/Todoliste'

const App = () => {
  return (
    <div>
      <Header/>
      <Todoliste/>
    </div>
  )
}

export default App

