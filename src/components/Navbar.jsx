import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/galeria', label: 'Galeria' },
  { to: '/agendamento', label: 'Agendar' },
  { to: '/meus-veiculos', label: 'Meus Veículos' },
  { to: '/fidelidade', label: 'Fidelidade' },
  { to: '/contato', label: 'Contato' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(26,26,26,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,215,0,0.15)',
      padding: '0 20px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Zap size={22} color="#FFD700" fill="#FFD700" />
          <span style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: 1 }}>
            AUTO <span style={{ color: '#FFD700' }}>GLOSS</span>
          </span>
        </NavLink>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              style={({ isActive }) => ({
                fontSize: '0.9rem', fontWeight: 500,
                color: isActive ? '#FFD700' : '#AAAAAA',
                transition: 'color 0.2s',
              })}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/agendamento">
            <button className="btn-gold" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              Agendar Agora
            </button>
          </NavLink>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', color: '#fff', display: 'none' }} className="hamburger">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: '#1A1A1A', borderTop: '1px solid rgba(255,215,0,0.1)',
          padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}
              style={({ isActive }) => ({ color: isActive ? '#FFD700' : '#AAAAAA', fontWeight: 500 })}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
