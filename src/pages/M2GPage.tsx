import React, { useState } from 'react';
import { useM2GStore } from '../stores/useM2GStore';
import { PT_BR } from '../lib/m2g/i18n/pt-BR';
import { isFeatureEnabled } from '../lib/feature-flags';
import {
  Shield,
  Compass,
  Heart,
  AlertTriangle,
  Sun,
  Flame,
  Plus,
  CalendarCheck,
  LifeBuoy,
  Download,
} from 'lucide-react';
import type { OperationalMode, M2GTaskMeta } from '../lib/m2g/types';
import { getModeChangeDescription, CLIMA_LABELS } from '../lib/m2g/daily-log';
import { DailyCheckinModal } from '../components/m2g/DailyCheckinModal';
import { MissionForm } from '../components/m2g/MissionForm';
import { G7EmergencyModal } from '../components/m2g/G7EmergencyModal';
import { buildM2GJsonExport, downloadM2GFile } from '../lib/m2g/export';
import { getNarrativePackage, actLabel, narrativeToneAllowed } from '../lib/m2g/narrative';

export const M2GPage: React.FC = () => {
  const enabled = isFeatureEnabled('m2g');
  const mode = useM2GStore((s) => s.mode);
  const phase = useM2GStore((s) => s.phase);
  const kernelStatus = useM2GStore((s) => s.kernelStatus);
  const dailyLog = useM2GStore((s) => s.dailyLog);
  const setMode = useM2GStore((s) => s.setMode);
  const setKernelStatus = useM2GStore((s) => s.setKernelStatus);
  const settings = useM2GStore((s) => s.settings);
  const narrativeMode = useM2GStore((s) => s.narrativeMode);
  const setNarrativeMode = useM2GStore((s) => s.setNarrativeMode);

  const [isCheckinOpen, setIsCheckinOpen] = useState(false);
  const [isMissionFormOpen, setIsMissionFormOpen] = useState(false);
  const [pendingMode, setPendingMode] = useState<OperationalMode | null>(null);

  if (!enabled) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>
        <h2>Módulo M2G Desativado</h2>
        <p>A feature flag `m2g` está desligada neste ambiente.</p>
      </div>
    );
  }

  const toneAllowed = narrativeToneAllowed(kernelStatus, mode);
  const n = getNarrativePackage(narrativeMode, kernelStatus, mode);
  const act = actLabel(phase);
  const modeInfo = PT_BR.modes[mode];
  const climaVal = dailyLog?.clima || 7;
  const pisosCompleted = dailyLog?.pisos_completed_count ?? 6;

  const handleModeClick = (m: OperationalMode) => {
    if (m === mode) return;
    setPendingMode(m);
  };

  const confirmModeChange = () => {
    if (pendingMode) {
      setMode(pendingMode);
      setPendingMode(null);
    }
  };

  const handleExportBackup = () => {
    const payload = buildM2GJsonExport(
      {
        m2g_settings: settings ? [settings] : [],
        m2g_task_meta: tasks,
        m2g_xp_ledger: [],
        m2g_daily_log: dailyLog ? [dailyLog] : [],
        m2g_kernel_events: [],
      },
      { excludeAltar: true, maskUserId: true }
    );
    downloadM2GFile(payload, 'json');
  };

  const triggerEmergency = () => {
    setKernelStatus('g7');
  };

  return (
    <div style={{ padding: '24px 32px', maxWidth: 1200, margin: '0 auto', color: '#F8FAFC' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 24,
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Compass size={28} color="#D4AF37" />
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: '0.02em' }}>
              {n.appName}
            </h1>
          </div>
          <p style={{ margin: '4px 0 0 38px', color: '#94A3B8', fontSize: 13 }}>
            {n.tagline} · {act.act}: {act.title} · Fase {phase} (Baseline D-60)
          </p>
        </div>

        {/* Action Buttons & Current Mode Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Botão Permanente de Ajuda Imediata (AC3 / INV-01) */}
          <button
            onClick={triggerEmergency}
            title="Acionar ajuda imediata e pausar o sistema (G7)"
            style={{
              padding: '8px 14px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid #EF4444',
              color: '#FCA5A5',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <LifeBuoy size={16} color="#EF4444" />
            Ajuda Imediata
          </button>

          <button
            onClick={() => setIsCheckinOpen(true)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              background: '#1E293B',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#F8FAFC',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <CalendarCheck size={16} color="#38BDF8" />
            Registro Diário (2 min)
          </button>

          <button
            onClick={handleExportBackup}
            title="Exportar backup offline M2G (JSON consolidado)"
            style={{
              padding: '8px 14px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              background: '#1E293B',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#F8FAFC',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Download size={16} color="#A78BFA" />
            Backup M2G
          </button>

          <button
            onClick={() => setNarrativeMode(narrativeMode === 'painel' ? 'neutro' : 'painel')}
            title={
              !toneAllowed
                ? 'Tom narrativo desativado compulsoriamente pelo Kernel de Realidade (INV-31)'
                : `Alternar tom narrativo (Atual: ${narrativeMode === 'painel' ? 'Voz do Painel' : 'Neutro Direto'})`
            }
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              background:
                narrativeMode === 'painel' && toneAllowed
                  ? 'rgba(212, 175, 55, 0.15)'
                  : 'rgba(255, 255, 255, 0.05)',
              border:
                narrativeMode === 'painel' && toneAllowed
                  ? '1px solid #D4AF37'
                  : '1px solid rgba(255, 255, 255, 0.15)',
              color: narrativeMode === 'painel' && toneAllowed ? '#D4AF37' : '#94A3B8',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            Tom: {toneAllowed ? (narrativeMode === 'painel' ? 'Painel' : 'Neutro') : 'Neutro (Trava Kernel)'}
          </button>

          <button
            onClick={() => setIsMissionFormOpen(true)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              background: '#D4AF37',
              border: 'none',
              color: '#0A2540',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Plus size={16} />
            Nova Missão M2G
          </button>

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
            background:
              kernelStatus === 'red' || kernelStatus === 'g7'
                ? 'rgba(239,68,68,0.15)'
                : 'rgba(245,158,11,0.15)',
            border: `1px solid ${
              kernelStatus === 'red' || kernelStatus === 'g7' ? '#EF4444' : '#F59E0B'
            }`,
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <AlertTriangle
            color={kernelStatus === 'red' || kernelStatus === 'g7' ? '#EF4444' : '#F59E0B'}
            size={24}
          />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{PT_BR.kernel[kernelStatus]}</div>
            <div style={{ fontSize: 12, color: '#CBD5E1', marginTop: 2 }}>
              {kernelStatus === 'g7'
                ? PT_BR.crisis.g7Message
                : 'O Kernel de Realidade detectou necessidade de redução de carga e cuidado prioritário.'}
            </div>
          </div>
        </div>
      )}

      {/* Painel das 3 Métricas do Item 45 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        {/* Métrica 1: Clima */}
        <div
          style={{
            background: '#1E293B',
            borderRadius: 12,
            padding: 16,
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94A3B8', fontSize: 12 }}>
            <Sun size={16} color="#F59E0B" /> Clima Interno
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#F8FAFC', margin: '8px 0 4px 0' }}>
            {climaVal} <span style={{ fontSize: 14, color: '#64748B' }}>/ 10</span>
          </div>
          <div style={{ fontSize: 12, color: '#94A3B8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {CLIMA_LABELS[climaVal]}
          </div>
        </div>

        {/* Métrica 2: Cumprimento de Pisos */}
        <div
          style={{
            background: '#1E293B',
            borderRadius: 12,
            padding: 16,
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94A3B8', fontSize: 12 }}>
            <Heart size={16} color="#10B981" /> Pisos da Fase 0
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#10B981', margin: '8px 0 4px 0' }}>
            {pisosCompleted} <span style={{ fontSize: 14, color: '#64748B' }}>/ 6</span>
          </div>
          <div style={{ fontSize: 12, color: '#94A3B8' }}>
            Base biológica sustentada sem geração de XP (INV-04)
          </div>
        </div>

        {/* Métrica 3: Missão Mínima do Dia */}
        <div
          style={{
            background: '#1E293B',
            borderRadius: 12,
            padding: 16,
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94A3B8', fontSize: 12 }}>
            <Flame size={16} color="#38BDF8" /> Missão do Dia
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#F8FAFC', margin: '14px 0 4px 0' }}>
            {dailyLog?.journal_short ? 'Registrada no diário' : 'Aguardando ação (2 a 12 min)'}
          </div>
          <div style={{ fontSize: 12, color: '#94A3B8' }}>
            Apenas 1 micro-passo para quebrar inércia
          </div>
        </div>
      </div>

      {/* Grid of Foundation Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {/* Card 1: Modos de Operação */}
        <div
          style={{
            background: '#1E293B',
            borderRadius: 12,
            padding: 20,
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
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
                onClick={() => handleModeClick(m)}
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
        <div
          style={{
            background: '#1E293B',
            borderRadius: 12,
            padding: 20,
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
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

      {/* Mode Change Confirmation Dialog */}
      {pendingMode && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(10, 15, 30, 0.75)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1100,
            padding: 16,
          }}
        >
          <div
            style={{
              background: '#0F172A',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 16,
              maxWidth: 480,
              width: '100%',
              padding: 24,
              color: '#F8FAFC',
            }}
          >
            <h3 style={{ margin: '0 0 12px 0', fontSize: 18, color: '#D4AF37' }}>
              {getModeChangeDescription(pendingMode).title}
            </h3>
            <p style={{ fontSize: 14, color: '#CBD5E1', lineHeight: '1.5', margin: '0 0 12px 0' }}>
              {getModeChangeDescription(pendingMode).description}
            </p>
            <div
              style={{
                background: 'rgba(255,255,255,0.03)',
                padding: 12,
                borderRadius: 8,
                fontSize: 13,
                color: '#94A3B8',
                marginBottom: 20,
              }}
            >
              💡 <strong>Recomendação:</strong> {getModeChangeDescription(pendingMode).actionRecommendation}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                onClick={() => setPendingMode(null)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 6,
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#94A3B8',
                  cursor: 'pointer',
                }}
              >
                Cancelar
              </button>
              <button
                onClick={confirmModeChange}
                style={{
                  padding: '8px 20px',
                  borderRadius: 6,
                  background: '#D4AF37',
                  border: 'none',
                  color: '#0A2540',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Confirmar Mudança
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mission Form Modal */}
      {isMissionFormOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(10, 15, 30, 0.75)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 16,
          }}
        >
          <div style={{ maxWidth: 640, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <MissionForm
              taskId={`task-${Date.now()}`}
              onSave={(meta) => {
                setIsMissionFormOpen(false);
              }}
              onCancel={() => setIsMissionFormOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Daily Check-in Modal */}
      <DailyCheckinModal isOpen={isCheckinOpen} onClose={() => setIsCheckinOpen(false)} />

      {/* G7 Fullscreen Emergency Modal (AC2 / INV-01 / INV-17) */}
      <G7EmergencyModal
        isOpen={kernelStatus === 'g7'}
        onAcknowledge={() => setKernelStatus('none')}
      />
    </div>
  );
};

export default M2GPage;
