import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Shield, Droplets, Wind, Car, Brush } from 'lucide-react'

const servicos = [
  {
    icon: Sparkles, title: 'Polimento Técnico', price: 'R$ 350',
    desc: 'Remoção de riscos superficiais, oxidação e manchas. Devolve o brilho original da pintura.',
    items: ['Polimento de corte', 'Polimento de refino', 'Lustração final', 'Aplicação de cera'],
    tag: 'Mais Popular',
  },
  {
    icon: Shield, title: 'Vitrificação Premium', price: 'R$ 1.200',
    desc: 'Proteção cerâmica de longa duração. Hidrofóbico, resistente a UV e riscos leves.',
    items: ['Descontaminação química', 'Polimento preparatório', 'Aplicação de coating cerâmico', 'Garantia de 2 anos'],
    tag: 'Premium',
  },
  {
    icon: Droplets, title: 'Higienização Completa', price: 'R$ 280',
    desc: 'Limpeza profunda interna e externa. Elimina bactérias, odores e sujeiras acumuladas.',
    items: ['Lavagem externa', 'Aspiração interna', 'Limpeza de couro/tecido', 'Aromatização'],
    tag: null,
  },
  {
    icon: Wind, title: 'Sanitização Ozônio', price: 'R$ 150',
    desc: 'Eliminação de 99,9% de bactérias e vírus com gás ozônio. Ideal para veículos de frota.',
    items: ['Aplicação de ozônio', 'Eliminação de odores', 'Certificado de sanitização'],
    tag: null,
  },
  {
    icon: Car, title: 'Detailing Completo', price: 'R$ 1.800',
    desc: 'Pacote completo: polimento + vitrificação + higienização. O melhor para seu veículo.',
    items: ['Polimento técnico', 'Vitrificação cerâmica', 'Higienização completa', 'Tratamento de plásticos', 'Cristalização de vidros'],
    tag: 'Melhor Custo-Benefício',
  },
  {
    icon: Brush, title: 'Restauração de Faróis', price: 'R$ 120',
    desc: 'Recuperação de faróis amarelados e opacos. Melhora a visibilidade e a estética.',
    items: ['Lixamento progressivo', 'Polimento', 'Selante UV'],
    tag: null,
  },
]

export default function Servicos() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState([])

  const toggle = (title) => {
    setSelected(prev => prev.includes(title) ? prev.filter(s => s !== title) : [...prev, title])
  }

  return (
    <div style={{ paddingTop: 64 }}>
      <section className="section">
        <p className="section-subtitle">O que fazemos</p>
        <h2 className="section-title">Nossos <span>Serviços</span></h2>

        {selected.length > 0 && (
          <div style={{
            background: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.3)',
            borderRadius: 12, padding: '16px 20px', marginBottom: 32,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
          }}>
            <span style={{ color: '#FFD700', fontWeight: 600 }}>
              {selected.length} serviço(s) selecionado(s): {selected.join(', ')}
            </span>
            <button className="btn-gold" onClick={() => navigate('/agendamento')} style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
              Agendar Selecionados
            </button>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {servicos.map(({ icon: Icon, title, price, desc, items, tag }) => {
            const isSelected = selected.includes(title)
            return (
              <div key={title} className="glass-card" style={{
                padding: 28, position: 'relative',
                border: isSelected ? '1px solid #FFD700' : '1px solid rgba(255,215,0,0.15)',
                transition: 'border 0.2s',
              }}>
                {tag && (
                  <span style={{
                    position: 'absolute', top: 16, right: 16,
                    background: '#FFD700', color: '#1A1A1A',
                    fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: 20,
                  }}>{tag}</span>
                )}

                <div style={{
                  width: 48, height: 48, borderRadius: 10,
                  background: 'rgba(255,215,0,0.1)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', marginBottom: 16,
                }}>
                  <Icon size={22} color="#FFD700" />
                </div>

                <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 6 }}>{title}</h3>
                <div style={{ color: '#FFD700', fontWeight: 800, fontSize: '1.3rem', marginBottom: 12 }}>{price}</div>
                <p style={{ color: '#AAAAAA', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 16 }}>{desc}</p>

                <ul style={{ listStyle: 'none', marginBottom: 20 }}>
                  {items.map(item => (
                    <li key={item} style={{ color: '#CCC', fontSize: '0.85rem', padding: '4px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#FFD700', fontSize: '0.7rem' }}>✦</span> {item}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => toggle(title)}
                  className={isSelected ? 'btn-gold' : 'btn-outline'}
                  style={{ width: '100%', padding: '10px' }}
                >
                  {isSelected ? '✓ Selecionado' : 'Selecionar'}
                </button>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
