import React from 'react';
import { useM2GStore } from '../stores/useM2GStore';
import { PT_BR } from '../lib/m2g/i18n/pt-BR';
import { isFeatureEnabled } from '../lib/feature-flags';
import { Shield, Compass, Heart, AlertTriangle } from 'lucide-react';

export const M2GPage: React.FC = () => {
  const enabled = isFeatureEnabled('m2g');
  const mode = useM2GStore((s) => s.mode);
  const phase = useM2GStore((s) => s.phase);
  const kernelStatus = useM2GStore((s) => s.kernelStatus);
  const setMode = useM2GStore((s) => s.setMode);

  if (!enabled) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>
        <h2>Módulo M2G Desativado</h2>
        <p>A feature flag `m2g` está desligada neste ambiente.</p>
      </div>
    );
  }

  const modeInfo = PT_BR.modes[mode];

  return (
    <div style={{ padding: '24px 32px', maxWidth: 1200, margin: '0 auto', color: '#F8FAFC' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Compass size={28} color="#D4AF37" />
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: '0.02em' }}>
              {PT_BR.appName}
            </h1>
          </div>
          <p style={{ margin: '4px 0 0 38px', color: '#94A3B8', fontSize: 13 }}>
            {PT_BR.tagline} · Fase {phase} (Baseline)
          </p>
        </div>

        {/* Current Mode Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 700,
              background: modeInfo.badgeColor,
              color: '#0A2540',
            }}
          >
            {modeInfo.name}
          </span>
        </div>
      </div>

      {/* Kernel Status Bar */}
      {kernelStatus !== 'none' && (
        <div
          style={{
            background: kernelStatus === 'red' || kernelStatus === 'g7' ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)',
            border: `1px solid ${kernelStatus === 'red' || kernelStatus === 'g7' ? '#EF4444' : '#F59E0B'}`,
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <AlertTriangle color={kernelStatus === 'red' || kernelStatus === 'g7' ? '#EF4444' : '#F59E0B'} size={24} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>
              {PT_BR.kernel[kernelStatus]}
            </div>
            <div style={{ fontSize: 12, color: '#CBD5E1', marginTop: 2 }}>
              {kernelStatus === 'g7'
                ? PT_BR.crisis.g7Message
                : 'O Kernel de Realidade detectou necessidade de redução de carga e cuidado prioritário.'}
            </div>
          </div>
        </div>
      )}

      {/* Grid of Foundation Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {/* Card 1: Modos de Operação */}
        <div style={{ background: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Shield size={20} color="#00D4FF" />
            <h3 style={{ margin: 0, fontSize: 16 }}>Modo de Operação</h3>
          </div>
          <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 16 }}>
            {modeInfo.description}
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['normal', 'minimo', 'sobrev'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: mode === m ? '1px solid #D4AF37' : '1px solid rgba(255,255,255,0.1)',
                  background: mode === m ? 'rgba(212,175,55,0.2)' : 'rgba(255,255,255,0.05)',
                  color: mode === m ? '#D4AF37' : '#94A3B8',
                }}
              >
                {PT_BR.modes[m].name.replace('Modo ', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Card 2: Pisos da Fase 0 */}
        <div style={{ background: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Heart size={20} color="#10B981" />
            <h3 style={{ margin: 0, fontSize: 16 }}>Pisos Inegociáveis (Fase 0)</h3>
          </div>
          <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 12 }}>
            Base de sustentação vital sem geração de XP.
          </p>
          <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, color: '#CBD5E1', lineHeight: '1.8' }}>
            <li>{PT_BR.pisos.sono}</li>
            <li>{PT_BR.pisos.agua}</li>
            <li>{PT_BR.pisos.movimento}</li>
            <li>{PT_BR.pisos.leitura}</li>
            <li>{PT_BR.pisos.altar}</li>
            <li>{PT_BR.pisos.sobriedade}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default M2GPage;
