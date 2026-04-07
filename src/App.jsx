import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import Servicos from './pages/Servicos'
import Galeria from './pages/Galeria'
import Agendamento from './pages/Agendamento'
import MeusVeiculos from './pages/MeusVeiculos'
import Fidelidade from './pages/Fidelidade'
import Contato from './pages/Contato'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/agendamento" element={<Agendamento />} />
        <Route path="/meus-veiculos" element={<MeusVeiculos />} />
        <Route path="/fidelidade" element={<Fidelidade />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
      <WhatsAppButton />
    </>
  )
}
