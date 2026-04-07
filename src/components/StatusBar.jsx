import React from 'react'
import { CheckCircle, Clock, Wrench, Star } from 'lucide-react'

const steps = [
  { key: 'aguardando', label: 'Aguardando', icon: Clock },
  { key: 'em_execucao', label: 'Em Execução', icon: Wrench },
  { key: 'finalizado', label: 'Finalizado', icon: CheckCircle },
]

export default function StatusBar({ status = 'em_execucao' }) {
  const currentIndex = steps.findIndex(s => s.key === status)

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, width: '100%' }}>
      {steps.map((step, i) => {
        const Icon = step.icon
        const done = i <= currentIndex
        const active = i === currentIndex

        return (
          <React.Fragment key={step.key}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: done ? '#FFD700' : 'rgba(255,255,255,0.08)',
                border: active ? '2px solid #FFD700' : '2px solid transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s',
                boxShadow: active ? '0 0 16px rgba(255,215,0,0.4)' : 'none',
              }}>
                <Icon size={20} color={done ? '#1A1A1A' : '#555'} />
              </div>
              <span style={{ fontSize: '0.75rem', marginTop: 6, color: done ? '#FFD700' : '#555', fontWeight: done ? 600 : 400 }}>
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div style={{
                height: 2, flex: 2,
                background: i < currentIndex ? '#FFD700' : 'rgba(255,255,255,0.1)',
                marginBottom: 20, transition: 'background 0.3s',
              }} />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
