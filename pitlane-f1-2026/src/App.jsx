import { Routes, Route } from 'react-router-dom'
import { TransitionProvider } from './context/TransitionContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import RaceDetail from './pages/RaceDetail'
import MyGarage from './pages/MyGarage'
import MySeason from './pages/MySeason'
import './App.css'

function App() {
  return (
    <TransitionProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/calendrier" element={<Calendar />} />
          <Route path="/calendrier/:id" element={<RaceDetail />} />
          <Route path="/mongarage" element={<MyGarage />} />
          <Route path="/masaison" element={<MySeason />} />
        </Route>
      </Routes>
    </TransitionProvider>
  )
}

export default App
