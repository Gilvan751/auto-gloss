import React, { useState } from 'react'
import { Car, Plus, X } from 'lucide-react'
import StatusBar from '../components/StatusBar'

const initialVehicles = [
  {
    id: 1, model: 'BMW M3', year: '2022', plate: 'ABC-1234', color: 'Azul',
    history: [
      { date: '15/03/2024', service: 'Polimento Técnico', status: 'finalizado', value: 'R$ 350' },
      { date: '10/01/2024', service: 'Higienização Completa', status: 'finalizado', value: 'R$ 280' },
    ],
    currentStatus: 'finalizado',
  },
  {
    id: 2, model: 'Porsche Cayenne', year: '2023', plate: 'XYZ-5678', color: 'Preto',
    history: [
      { date: '02/04/2024', service: 'Vitrificação Premium', status: 'em_execucao', value: 'R$ 1.200' },
    ],
    currentStatus: 'em_execucao',
  },
]

export default function MeusVeiculos() {
  const [vehicles, setVehicles] = useState(initialVehicles)
  const [selected, setSelected] = useState(initialVehicles[0])
  const [showForm, setShowForm] = useState(false)
  const [newVehicle, setNewVehicle] = useState({ model: '', year: '', plate: '', color: '' })

  const addVehicle = () => {
    if (!newVehicle.model || !newVehicle.plate) return
    const v = { ...newVehicle, id: Date.now(), history: [], currentStatus: null }
    setVehicles(prev => [...prev, v])
    setShowForm(false)
    setNewVehicle({ model: '', year: '', plate: '', color: '' })
  }

  return (
    <div style={{ paddingTop: 64 }}>
      <section className="section">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <p className="section-subtitle" style={{ marginBottom: 4 }}>Sua garagem digital</p>
            <h2 className="section-title">Meus <span>Veículos</span></h2>
          </div>
          <button className="btn-gold" onClick={() => setShowForm(true)} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Plus size={18} /> Adicionar Veículo
          </button>
        </div>

        {/* Add vehicle modal */}
        {showForm && (
          <div style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 300,
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
          }}>
            <div className="glass-card" style={{ padding: 32, width: '100%', maxWidth: 440, position: 'relative' }}>
              <button onClick={() => setShowForm(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: '#AAA', cursor: 'pointer' }}>
                <X size={20} />
              </button>
              <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Novo Veículo</h3>
              {[
                { key: 'model', label: 'Modelo', placeholder: 'Ex: BMW M3 2023' },
                { key: 'year', label: 'Ano', placeholder: 'Ex: 2023' },
                { key: 'plate', label: 'Placa', placeholder: 'ABC-1234' },
                { key: 'color', label: 'Cor', placeholder: 'Ex: Preto' },
              ].map(({ key, label, placeholder }) => (
                <div key={key} style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: '0.82rem', color: '#AAA', display: 'block', marginBottom: 6 }}>{label}</label>
                  <input
                    value={newVehicle[key]}
                    onChange={e => setNewVehicle(v => ({ ...v, [key]: e.target.value }))}
                    placeholder={placeholder}
                    style={{
                      width: '100%', padding: '11px 14px', borderRadius: 8,
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff', fontSize: '0.9rem', outline: 'none',
                    }}
                  />
                </div>
              ))}
              <button className="btn-gold" onClick={addVehicle} style={{ width: '100%', marginTop: 8 }}>Salvar Veículo</button>
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 24, marginTop: 32 }} className="vehicles-grid">
          {/* Vehicle list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {vehicles.map(v => (
              <button key={v.id} onClick={() => setSelected(v)} style={{
                padding: '16px', borderRadius: 12, border: `1px solid ${selected?.id === v.id ? '#FFD700' : 'rgba(255,255,255,0.08)'}`,
                background: selected?.id === v.id ? 'rgba(255,215,0,0.08)' : 'rgba(255,255,255,0.03)',
                textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(255,215,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Car size={20} color="#FFD700" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: selected?.id === v.id ? '#FFD700' : '#fff' }}>{v.model}</div>
                    <div style={{ fontSize: '0.78rem', color: '#777' }}>{v.plate} · {v.color}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Vehicle detail */}
          {selected && (
            <div>
              {selected.currentStatus && (
                <div className="glass-card" style={{ padding: 24, marginBottom: 20 }}>
                  <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Status Atual do Serviço</h3>
                  <StatusBar status={selected.currentStatus} />
                </div>
              )}

              <div className="glass-card" style={{ padding: 24 }}>
                <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Histórico de Serviços</h3>
                {selected.history.length === 0 ? (
                  <p style={{ color: '#555' }}>Nenhum serviço registrado ainda.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {selected.history.map((h, i) => (
                      <div key={i} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '14px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.04)',
                        flexWrap: 'wrap', gap: 8,
                      }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{h.service}</div>
                          <div style={{ color: '#777', fontSize: '0.8rem', marginTop: 2 }}>{h.date}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ color: '#FFD700', fontWeight: 700 }}>{h.value}</div>
                          <div style={{
                            fontSize: '0.75rem', marginTop: 2,
                            color: h.status === 'finalizado' ? '#4ade80' : '#FFD700',
                          }}>
                            {h.status === 'finalizado' ? '✓ Finalizado' : '⟳ Em execução'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          .vehicles-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
