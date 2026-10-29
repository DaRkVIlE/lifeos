import React, { useState } from 'react';
import { PT_BR } from '../../lib/m2g/i18n/pt-BR';
import { Phone, Heart, Copy, Check, ShieldAlert, LifeBuoy } from 'lucide-react';
import { useM2GStore } from '../../stores/useM2GStore';

export interface G7EmergencyModalProps {
  isOpen: boolean;
  onAcknowledge: () => void;
}

export const G7EmergencyModal: React.FC<G7EmergencyModalProps> = ({
  isOpen,
  onAcknowledge,
}) => {
  const [copied, setCopied] = useState(false);
  const setMode = useM2GStore((s) => s.setMode);

  if (!isOpen) return null;

  const copyTemplate = () => {
    navigator.clipboard.writeText(PT_BR.crisis.emergencyContactTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSafeExit = () => {
    setMode('sobrev'); // Sai sempre em modo sobrevivência para proteção
    onAcknowledge();
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: '#0B0F19',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        color: '#F8FAFC',
        overflowY: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: 620,
          width: '100%',
          background: '#111827',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          borderRadius: 20,
          padding: 32,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              background: 'rgba(239, 68, 68, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Heart size={26} color="#EF4444" />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#F8FAFC' }}>
              {PT_BR.crisis.g7Title}
            </h2>
            <span style={{ fontSize: 13, color: '#94A3B8' }}>
              Kernel de Realidade Ativado · Prioridade Vital Absoluta
            </span>
          </div>
        </div>

        {/* Message */}
        <p style={{ fontSize: 15, lineHeight: '1.6', color: '#E2E8F0', marginBottom: 24 }}>
          {PT_BR.crisis.g7Message}
        </p>

        {/* Contacts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
          {/* CVV */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Phone size={22} color="#10B981" />
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>CVV — Apoio Emocional</div>
                <div style={{ fontSize: 13, color: '#94A3B8' }}>Ligação gratuita e confidencial, 24 horas</div>
              </div>
            </div>
            <a
              href="tel:188"
              style={{
                background: '#10B981',
                color: '#0A2540',
                fontWeight: 700,
                fontSize: 14,
                padding: '8px 16px',
                borderRadius: 8,
                textDecoration: 'none',
              }}
            >
              Ligar 188
            </a>
          </div>

          {/* SAMU */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 12,
              padding: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <LifeBuoy size={22} color="#EF4444" />
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>SAMU — Emergência Médica</div>
                <div style={{ fontSize: 13, color: '#94A3B8' }}>Em caso de risco imediato à vida</div>
              </div>
            </div>
            <a
              href="tel:192"
              style={{
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid #EF4444',
                color: '#F8FAFC',
                fontWeight: 700,
                fontSize: 14,
                padding: '8px 16px',
                borderRadius: 8,
                textDecoration: 'none',
              }}
            >
              Ligar 192
            </a>
          </div>
        </div>

        {/* Mensagem para pessoa de confiança */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', marginBottom: 8 }}>
            {PT_BR.crisis.emergencyContactPrompt}
          </div>
          <div
            style={{
              background: '#1F2937',
              borderRadius: 10,
              padding: 12,
              border: '1px solid rgba(255, 255, 255, 0.1)',
              fontSize: 13,
              color: '#F3F4F6',
              fontStyle: 'italic',
              marginBottom: 10,
            }}
          >
            "{PT_BR.crisis.emergencyContactTemplate}"
          </div>
          <button
            onClick={copyTemplate}
            style={{
              padding: '6px 14px',
              borderRadius: 6,
              fontSize: 12,
              background: copied ? '#10B981' : 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              color: '#F8FAFC',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Mensagem Copiada!' : 'Copiar Texto para Enviar'}
          </button>
        </div>

        {/* Notice & Safe Exit */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 12, color: '#64748B' }}>
            {PT_BR.crisis.stopGameNotice}
          </span>
          <button
            onClick={handleSafeExit}
            style={{
              padding: '10px 20px',
              borderRadius: 8,
              background: '#374151',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#F8FAFC',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            Estou seguro agora (Retomar em Sobrevivência)
          </button>
        </div>
      </div>
    </div>
  );
};

export default G7EmergencyModal;
