import React, { useState } from 'react'
import { Star, Gift, Copy, Check } from 'lucide-react'

const rewards = [
  { points: 100, label: '10% de desconto', desc: 'Válido em qualquer serviço', icon: '🎁' },
  { points: 200, label: 'Higienização Grátis', desc: 'Higienização completa sem custo', icon: '✨' },
  { points: 500, label: 'Polimento Grátis', desc: 'Polimento técnico completo', icon: '⭐' },
  { points: 1000, label: 'Detailing Completo', desc: 'Pacote premium sem custo', icon: '🏆' },
]

export default function Fidelidade() {
  const userPoints = 180
  const [copied, setCopied] = useState(false)
  const referralCode = 'GLOSS-AMIGO-2024'

  const copyCode = () => {
    navigator.clipboard.writeText(referralCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const progress = Math.min((userPoints / 200) * 100, 100)

  return (
    <div style={{ paddingTop: 64 }}>
      <section className="section">
        <p className="section-subtitle">Quanto mais você usa, mais você ganha</p>
        <h2 className="section-title">Programa de <span>Fidelidade</span></h2>

        {/* Points card */}
        <div style={{
          background: 'linear-gradient(135deg, #2a2a2a, #1a1a1a)',
          border: '1px solid rgba(255,215,0,0.3)',
          borderRadius: 20, padding: 32, marginBottom: 32, marginTop: 40,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -40, right: -40,
            width: 200, height: 200, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,215,0,0.08) 0%, transparent 70%)',
          }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ color: '#AAA', fontSize: '0.85rem', marginBottom: 4 }}>Seus pontos</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: '3.5rem', fontWeight: 900, color: '#FFD700', lineHeight: 1 }}>{userPoints}</span>
                <span style={{ color: '#AAA' }}>pts</span>
              </div>
              <p style={{ color: '#777', fontSize: '0.82rem', marginTop: 4 }}>Próxima recompensa: 200 pts</p>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={20} color="#FFD700" fill={i <= 3 ? '#FFD700' : 'none'} />
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ marginTop: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: '0.8rem', color: '#AAA' }}>Progresso para próxima recompensa</span>
              <span style={{ fontSize: '0.8rem', color: '#FFD700', fontWeight: 600 }}>{userPoints}/200 pts</span>
            </div>
            <div style={{ height: 8, background: 'rgba(255,255,255,0.08)', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${progress}%`,
                background: 'linear-gradient(90deg, #FFD700, #e6c200)',
                borderRadius: 4, transition: 'width 0.5s ease',
              }} />
            </div>
          </div>
        </div>

        {/* Rewards grid */}
        <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Recompensas disponíveis</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 48 }}>
          {rewards.map(r => {
            const unlocked = userPoints >= r.points
            return (
              <div key={r.label} className="glass-card" style={{
                padding: 24, opacity: unlocked ? 1 : 0.5,
                border: unlocked ? '1px solid rgba(255,215,0,0.3)' : '1px solid rgba(255,255,255,0.05)',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 12 }}>{r.icon}</div>
                <div style={{ color: '#FFD700', fontWeight: 700, fontSize: '0.85rem', marginBottom: 4 }}>{r.points} pts</div>
                <h4 style={{ fontWeight: 700, marginBottom: 4 }}>{r.label}</h4>
                <p style={{ color: '#AAA', fontSize: '0.82rem', marginBottom: 16 }}>{r.desc}</p>
                <button
                  disabled={!unlocked}
                  className={unlocked ? 'btn-gold' : 'btn-outline'}
                  style={{ width: '100%', padding: '9px', fontSize: '0.85rem', cursor: unlocked ? 'pointer' : 'not-allowed' }}
                >
                  {unlocked ? 'Resgatar' : `Faltam ${r.points - userPoints} pts`}
                </button>
              </div>
            )
          })}
        </div>

        {/* Referral */}
        <div className="glass-card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <Gift size={22} color="#FFD700" />
            <h3 style={{ fontWeight: 700 }}>Indique um amigo</h3>
          </div>
          <p style={{ color: '#AAA', fontSize: '0.9rem', marginBottom: 20, lineHeight: 1.6 }}>
            Compartilhe seu código e ganhe <strong style={{ color: '#FFD700' }}>50 pontos</strong> para cada amigo que agendar o primeiro serviço.
          </p>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{
              flex: 1, padding: '12px 16px', borderRadius: 8,
              background: 'rgba(255,215,0,0.05)', border: '1px solid rgba(255,215,0,0.2)',
              fontFamily: 'monospace', fontSize: '1rem', fontWeight: 700, color: '#FFD700',
              letterSpacing: 2,
            }}>
              {referralCode}
            </div>
            <button onClick={copyCode} className="btn-gold" style={{ display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}>
              {copied ? <><Check size={16} /> Copiado!</> : <><Copy size={16} /> Copiar</>}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
