import React from 'react'
import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react'

export default function Contato() {
  return (
    <div style={{ paddingTop: 64 }}>
      <section className="section">
        <p className="section-subtitle">Estamos aqui para você</p>
        <h2 className="section-title">Entre em <span>Contato</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, marginTop: 40 }}>
          {/* Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              { icon: MapPin, title: 'Endereço', lines: ['Av. das Nações Unidas, 1000', 'São Paulo, SP — 04578-000'] },
              { icon: Phone, title: 'Telefone / WhatsApp', lines: ['(11) 99999-9999'] },
              { icon: Clock, title: 'Horário de Funcionamento', lines: ['Segunda a Sexta: 08h às 18h', 'Sábado: 08h às 14h', 'Domingo: Fechado'] },
            ].map(({ icon: Icon, title, lines }) => (
              <div key={title} className="glass-card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(255,215,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} color="#FFD700" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{title}</div>
                  {lines.map(l => <div key={l} style={{ color: '#AAA', fontSize: '0.9rem' }}>{l}</div>)}
                </div>
              </div>
            ))}

            {/* Social */}
            <div className="glass-card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 700, marginBottom: 14 }}>Redes Sociais</div>
              <div style={{ display: 'flex', gap: 12 }}>
                {[
                  { icon: Instagram, label: '@autogloss', href: '#' },
                  { icon: Facebook, label: 'Auto Gloss', href: '#' },
                ].map(({ icon: Icon, label, href }) => (
                  <a key={label} href={href} style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '10px 16px', borderRadius: 8,
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                    color: '#CCC', fontSize: '0.85rem', transition: 'all 0.2s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#FFD700'; e.currentTarget.style.color = '#FFD700' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#CCC' }}
                  >
                    <Icon size={16} /> {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map embed */}
          <div>
            <div className="glass-card" style={{ overflow: 'hidden', height: '100%', minHeight: 400 }}>
              <iframe
                title="Localização Auto Gloss"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.9!2d-46.6!3d-23.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDM2JzAwLjAiUyA0NsKwMzYnMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div style={{ marginTop: 40, textAlign: 'center' }}>
          <a
            href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20mais%20informações."
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="btn-gold" style={{ fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#1A1A1A">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Falar no WhatsApp
            </button>
          </a>
        </div>
      </section>
    </div>
  )
}
