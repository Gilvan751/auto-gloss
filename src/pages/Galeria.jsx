import { useState } from 'react'
import antes01 from '../assets/fotoglossantes01.png'
import depois02 from '../assets/fotoglossdepois02.png'
import antes02 from '../assets/fotoglossantes03.png'
import depois03 from '../assets/fotoglossdepois03.png'

import antes04 from '../assets/fotoglossantes05.png'
import depois04 from '../assets/fotoglossdepois06.png'

import antes05 from '../assets/fotoglossantes06.png'
import depois05 from '../assets/fotoglossdepois07.png'
import antes06 from '../assets/fotoglossantes07.png'
import depois06 from '../assets/fotoglossdepois08.png'
import antes07 from '../assets/fotoglossantes08.png'
import depois07 from '../assets/fotoglossdepois09.png'



// Para adicionar mais fotos: coloque os arquivos em src/assets/ e importe acima
const gallery = [
  { id: 1, before: antes01, after: depois02, service: 'Polimento Técnico', car: 'BMW M3' },
  { id: 2, before: antes02, after: depois03, service: 'Vitrificação Premium', car: 'Porsche 911' },
  { id: 3, before: antes04, after: depois04, service: 'Higienização Completa', car: 'Mercedes C63' },
  { id: 4, before: antes05, after: depois05, service: 'Detailing Completo', car: 'Audi RS5' },
  { id: 5, before: antes06, after: depois06, service: 'Restauração de Faróis', car: 'Ferrari 488' },
  { id: 6, before: antes07, after: depois07, service: 'Polimento Técnico', car: 'Lamborghini Huracán' },
]

function BeforeAfterCard({ item }) {
  const [showAfter, setShowAfter] = useState(false)

  return (
    <div className="glass-card" style={{ overflow: 'hidden' }}>
      <div style={{ position: 'relative', aspectRatio: '3/2', overflow: 'hidden' }}>
        <img
          src={showAfter ? item.after : item.before}
          alt={`${showAfter ? 'Depois' : 'Antes'} - ${item.car}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s' }}
        />
        <div style={{
          position: 'absolute', top: 12, left: 12,
          background: showAfter ? '#FFD700' : 'rgba(0,0,0,0.7)',
          color: showAfter ? '#1A1A1A' : '#fff',
          padding: '4px 12px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700,
        }}>
          {showAfter ? 'DEPOIS' : 'ANTES'}
        </div>
      </div>

      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div>
            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>{item.car}</h3>
            <p style={{ color: '#FFD700', fontSize: '0.82rem', marginTop: 2 }}>{item.service}</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setShowAfter(false)}
            style={{
              flex: 1, padding: '8px', borderRadius: 8, border: 'none', fontSize: '0.85rem', fontWeight: 600,
              background: !showAfter ? '#FFD700' : 'rgba(255,255,255,0.08)',
              color: !showAfter ? '#1A1A1A' : '#AAA',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            Antes
          </button>
          <button
            onClick={() => setShowAfter(true)}
            style={{
              flex: 1, padding: '8px', borderRadius: 8, border: 'none', fontSize: '0.85rem', fontWeight: 600,
              background: showAfter ? '#FFD700' : 'rgba(255,255,255,0.08)',
              color: showAfter ? '#1A1A1A' : '#AAA',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            Depois
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Galeria() {
  return (
    <div style={{ paddingTop: 64 }}>
      <section className="section">
        <p className="section-subtitle">Nosso trabalho fala por si</p>
        <h2 className="section-title">Galeria <span>Antes & Depois</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginTop: 40 }}>
          {gallery.map(item => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
