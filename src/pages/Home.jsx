import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Sparkles, Droplets, Star, ChevronRight } from 'lucide-react'

const services = [
  { icon: Sparkles, title: 'Polimento', desc: 'Remoção de riscos e brilho profissional' },
  { icon: Shield, title: 'Vitrificação', desc: 'Proteção de longa duração para a pintura' },
  { icon: Droplets, title: 'Higienização', desc: 'Limpeza completa interna e externa' },
]

const testimonials = [
  { name: 'Ricardo M.', car: 'BMW M3', text: 'Serviço impecável. Meu carro saiu como novo da concessionária.', stars: 5 },
  { name: 'Fernanda L.', car: 'Porsche Cayenne', text: 'Profissionalismo de outro nível. Recomendo a todos.', stars: 5 },
  { name: 'Carlos A.', car: 'Mercedes GLE', text: 'Acompanhei tudo pelo app. Transparência total.', stars: 5 },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Hero */}
      <section style={{
        minHeight: '90vh', display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #1A1A1A 0%, #2a2a2a 50%, #1A1A1A 100%)',
        position: 'relative', overflow: 'hidden', padding: '0 20px',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '20%', right: '10%',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,215,0,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}>
          <div style={{ maxWidth: 620 }}>
            <span style={{
              background: 'rgba(255,215,0,0.1)', color: '#FFD700',
              padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem',
              fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase',
              border: '1px solid rgba(255,215,0,0.2)',
            }}>
              Estética Automotiva Premium
            </span>

            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.1, marginTop: 20, marginBottom: 20 }}>
              Seu carro merece o<br />
              <span style={{ color: '#FFD700' }}>melhor tratamento</span>
            </h1>

            <p style={{ color: '#AAAAAA', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: 36 }}>
              Serviços de detailing de alto padrão com acompanhamento em tempo real.
              Agende online, acompanhe o progresso e receba seu veículo impecável.
            </p>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <button className="btn-gold" onClick={() => navigate('/agendamento')} style={{ fontSize: '1rem' }}>
                Agendar Agora
              </button>
              <button className="btn-outline" onClick={() => navigate('/servicos')}>
                Ver Serviços
              </button>
            </div>

            <div style={{ display: 'flex', gap: 32, marginTop: 48 }}>
              {[['500+', 'Carros atendidos'], ['98%', 'Satisfação'], ['5★', 'Avaliação média']].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFD700' }}>{val}</div>
                  <div style={{ fontSize: '0.8rem', color: '#AAAAAA' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services highlight */}
      <section className="section">
        <p className="section-subtitle">O que oferecemos</p>
        <h2 className="section-title">Serviços em <span>Destaque</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 40 }}>
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card" style={{ padding: 28 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 12,
                background: 'rgba(255,215,0,0.1)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', marginBottom: 16,
              }}>
                <Icon size={24} color="#FFD700" />
              </div>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 8 }}>{title}</h3>
              <p style={{ color: '#AAAAAA', fontSize: '0.9rem', lineHeight: 1.6 }}>{desc}</p>
              <button
                onClick={() => navigate('/servicos')}
                style={{ background: 'none', border: 'none', color: '#FFD700', fontWeight: 600, marginTop: 16, display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.9rem' }}
              >
                Saiba mais <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: '#222', padding: '64px 20px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p className="section-subtitle">O que dizem nossos clientes</p>
          <h2 className="section-title">Avaliações <span>Reais</span></h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 40 }}>
            {testimonials.map(t => (
              <div key={t.name} className="glass-card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={16} color="#FFD700" fill="#FFD700" />
                  ))}
                </div>
                <p style={{ color: '#CCC', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: 16 }}>"{t.text}"</p>
                <div>
                  <div style={{ fontWeight: 700 }}>{t.name}</div>
                  <div style={{ color: '#FFD700', fontSize: '0.8rem' }}>{t.car}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 16 }}>
            Pronto para transformar<br /><span style={{ color: '#FFD700' }}>seu veículo?</span>
          </h2>
          <p style={{ color: '#AAAAAA', marginBottom: 32 }}>Agende agora e receba 10% de desconto na primeira visita.</p>
          <button className="btn-gold" onClick={() => navigate('/agendamento')} style={{ fontSize: '1.05rem' }}>
            Garantir Meu Desconto
          </button>
        </div>
      </section>
    </div>
  )
}
