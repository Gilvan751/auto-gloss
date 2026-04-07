import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Check } from 'lucide-react'

const SERVICES = ['Polimento Técnico', 'Vitrificação Premium', 'Higienização Completa', 'Sanitização Ozônio', 'Detailing Completo', 'Restauração de Faróis']
const TIMES = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00']

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']

export default function Agendamento() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selectedDay, setSelectedDay] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [selectedServices, setSelectedServices] = useState([])
  const [step, setStep] = useState(1) // 1: services, 2: date/time, 3: confirm, 4: done
  const [form, setForm] = useState({ name: '', phone: '', car: '', payment: 'pix' })

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1) }
    else setMonth(m => m - 1)
    setSelectedDay(null)
  }
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1) }
    else setMonth(m => m + 1)
    setSelectedDay(null)
  }

  const toggleService = (s) => {
    setSelectedServices(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }

  const isDisabled = (day) => {
    const d = new Date(year, month, day)
    return d < new Date(today.getFullYear(), today.getMonth(), today.getDate()) || d.getDay() === 0
  }

  if (step === 4) {
    return (
      <div style={{ paddingTop: 64, minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px' }}>
        <div className="glass-card" style={{ padding: 48, textAlign: 'center', maxWidth: 480 }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(255,215,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Check size={36} color="#FFD700" />
          </div>
          <h2 style={{ fontWeight: 800, fontSize: '1.6rem', marginBottom: 12 }}>Agendamento Confirmado!</h2>
          <p style={{ color: '#AAAAAA', lineHeight: 1.7, marginBottom: 8 }}>
            Olá, <strong style={{ color: '#fff' }}>{form.name}</strong>! Seu agendamento foi realizado com sucesso.
          </p>
          <p style={{ color: '#FFD700', fontWeight: 600, marginBottom: 24 }}>
            {selectedDay}/{month + 1}/{year} às {selectedTime}
          </p>
          <p style={{ color: '#AAAAAA', fontSize: '0.9rem', marginBottom: 32 }}>
            Você receberá uma confirmação via WhatsApp no número {form.phone}.
          </p>
          <button className="btn-gold" onClick={() => { setStep(1); setSelectedDay(null); setSelectedTime(null); setSelectedServices([]); setForm({ name: '', phone: '', car: '', payment: 'pix' }) }}>
            Novo Agendamento
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ paddingTop: 64 }}>
      <section className="section">
        <p className="section-subtitle">Escolha o melhor horário</p>
        <h2 className="section-title">Fazer <span>Agendamento</span></h2>

        {/* Steps indicator */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 40, marginTop: 8 }}>
          {['Serviços', 'Data & Hora', 'Confirmar'].map((label, i) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: step > i + 1 ? '#FFD700' : step === i + 1 ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.05)',
                border: step === i + 1 ? '2px solid #FFD700' : '2px solid transparent',
                fontSize: '0.8rem', fontWeight: 700,
                color: step > i + 1 ? '#1A1A1A' : step === i + 1 ? '#FFD700' : '#555',
              }}>
                {step > i + 1 ? <Check size={14} /> : i + 1}
              </div>
              <span style={{ fontSize: '0.85rem', color: step === i + 1 ? '#FFD700' : '#555', fontWeight: step === i + 1 ? 600 : 400 }}>{label}</span>
              {i < 2 && <div style={{ width: 24, height: 1, background: '#333' }} />}
            </div>
          ))}
        </div>

        {/* Step 1: Services */}
        {step === 1 && (
          <div>
            <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Selecione os serviços desejados</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12, marginBottom: 32 }}>
              {SERVICES.map(s => {
                const active = selectedServices.includes(s)
                return (
                  <button key={s} onClick={() => toggleService(s)} style={{
                    padding: '14px 18px', borderRadius: 10, border: `1px solid ${active ? '#FFD700' : 'rgba(255,255,255,0.1)'}`,
                    background: active ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.03)',
                    color: active ? '#FFD700' : '#CCC', fontWeight: active ? 600 : 400,
                    textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem',
                  }}>
                    {active && '✓ '}{s}
                  </button>
                )
              })}
            </div>
            <button className="btn-gold" disabled={selectedServices.length === 0} onClick={() => setStep(2)}
              style={{ opacity: selectedServices.length === 0 ? 0.4 : 1 }}>
              Próximo →
            </button>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {step === 2 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
            {/* Calendar */}
            <div className="glass-card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <button onClick={prevMonth} style={{ background: 'none', border: 'none', color: '#FFD700', cursor: 'pointer' }}><ChevronLeft size={20} /></button>
                <span style={{ fontWeight: 700 }}>{MONTHS[month]} {year}</span>
                <button onClick={nextMonth} style={{ background: 'none', border: 'none', color: '#FFD700', cursor: 'pointer' }}><ChevronRight size={20} /></button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center' }}>
                {['D','S','T','Q','Q','S','S'].map((d, i) => (
                  <div key={i} style={{ fontSize: '0.75rem', color: '#555', padding: '4px 0', fontWeight: 600 }}>{d}</div>
                ))}
                {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1
                  const disabled = isDisabled(day)
                  const selected = selectedDay === day
                  return (
                    <button key={day} disabled={disabled} onClick={() => setSelectedDay(day)} style={{
                      padding: '8px 4px', borderRadius: 8, border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
                      background: selected ? '#FFD700' : 'transparent',
                      color: disabled ? '#333' : selected ? '#1A1A1A' : '#CCC',
                      fontWeight: selected ? 700 : 400, fontSize: '0.9rem',
                      transition: 'all 0.15s',
                    }}>
                      {day}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Time slots */}
            <div>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Horários disponíveis</h3>
              {selectedDay ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                  {TIMES.map(t => (
                    <button key={t} onClick={() => setSelectedTime(t)} style={{
                      padding: '12px 8px', borderRadius: 8, border: `1px solid ${selectedTime === t ? '#FFD700' : 'rgba(255,255,255,0.1)'}`,
                      background: selectedTime === t ? 'rgba(255,215,0,0.15)' : 'rgba(255,255,255,0.03)',
                      color: selectedTime === t ? '#FFD700' : '#CCC', fontWeight: selectedTime === t ? 700 : 400,
                      cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.2s',
                    }}>
                      {t}
                    </button>
                  ))}
                </div>
              ) : (
                <p style={{ color: '#555' }}>Selecione uma data primeiro</p>
              )}

              <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
                <button className="btn-outline" onClick={() => setStep(1)}>← Voltar</button>
                <button className="btn-gold" disabled={!selectedDay || !selectedTime} onClick={() => setStep(3)}
                  style={{ opacity: !selectedDay || !selectedTime ? 0.4 : 1 }}>
                  Próximo →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div style={{ maxWidth: 560 }}>
            <div className="glass-card" style={{ padding: 24, marginBottom: 24 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16, color: '#FFD700' }}>Resumo do Agendamento</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#AAA' }}>Data</span>
                  <span style={{ fontWeight: 600 }}>{selectedDay}/{month + 1}/{year}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#AAA' }}>Horário</span>
                  <span style={{ fontWeight: 600 }}>{selectedTime}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ color: '#AAA' }}>Serviços</span>
                  <span style={{ fontWeight: 600, textAlign: 'right', maxWidth: 260 }}>{selectedServices.join(', ')}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
              {[
                { key: 'name', label: 'Seu nome', placeholder: 'Nome completo' },
                { key: 'phone', label: 'WhatsApp', placeholder: '(11) 99999-9999' },
                { key: 'car', label: 'Modelo do veículo', placeholder: 'Ex: BMW M3 2023' },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label style={{ fontSize: '0.85rem', color: '#AAA', display: 'block', marginBottom: 6 }}>{label}</label>
                  <input
                    value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    style={{
                      width: '100%', padding: '12px 16px', borderRadius: 8,
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff', fontSize: '0.95rem', outline: 'none',
                    }}
                  />
                </div>
              ))}

              <div>
                <label style={{ fontSize: '0.85rem', color: '#AAA', display: 'block', marginBottom: 8 }}>Forma de pagamento</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[['pix', 'PIX'], ['cartao', 'Cartão'], ['local', 'No local']].map(([val, label]) => (
                    <button key={val} onClick={() => setForm(f => ({ ...f, payment: val }))} style={{
                      flex: 1, padding: '10px', borderRadius: 8, border: `1px solid ${form.payment === val ? '#FFD700' : 'rgba(255,255,255,0.1)'}`,
                      background: form.payment === val ? 'rgba(255,215,0,0.1)' : 'transparent',
                      color: form.payment === val ? '#FFD700' : '#AAA', cursor: 'pointer', fontSize: '0.85rem', fontWeight: form.payment === val ? 600 : 400,
                    }}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn-outline" onClick={() => setStep(2)}>← Voltar</button>
              <button className="btn-gold"
                disabled={!form.name || !form.phone || !form.car}
                onClick={() => setStep(4)}
                style={{ flex: 1, opacity: !form.name || !form.phone || !form.car ? 0.4 : 1 }}>
                Confirmar Agendamento
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
