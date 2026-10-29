import React, { useState } from 'react';
import {
  PISOS_FASE_0,
  CLIMA_LABELS,
  BIOMAS_DISPONIVEIS,
  evaluateFloors,
} from '../../lib/m2g';
import type { M2GDailyLog } from '../../lib/m2g/types';
import { useM2GStore } from '../../stores/useM2GStore';
import { X, CheckCircle, Sun, CloudRain, ShieldCheck, Heart } from 'lucide-react';

export interface DailyCheckinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DailyCheckinModal: React.FC<DailyCheckinModalProps> = ({
  isOpen,
  onClose,
}) => {
  const dailyLog = useM2GStore((s) => s.dailyLog);
  const setDailyLog = useM2GStore((s) => s.setDailyLog);
  const mode = useM2GStore((s) => s.mode);

  const today = new Date().toISOString().split('T')[0];

  const [clima, setClima] = useState<number>(dailyLog?.clima || 7);
  const [bioma, setBioma] = useState<string>(dailyLog?.bioma || BIOMAS_DISPONIVEIS[0]);
  const [sleepHours, setSleepHours] = useState<number>(dailyLog?.sleep_hours || 7.5);
  const [waterLiters, setWaterLiters] = useState<number>(dailyLog?.water_liters || 2.0);
  const [journalShort, setJournalShort] = useState<string>(dailyLog?.journal_short || '');

  const [floorsState, setFloorsState] = useState<Record<string, boolean>>({
    sono: (dailyLog?.sleep_hours || 7.5) >= 7,
    agua: (dailyLog?.water_liters || 2.0) >= 2,
    movimento: (dailyLog?.movement_minutes || 30) >= 20,
    leitura: (dailyLog?.reading_minutes || 20) >= 15,
    altar: dailyLog?.prayer_completed ?? true,
    sobriedade: dailyLog?.zero_alcohol ?? true,
  });

  if (!isOpen) return null;

  const toggleFloor = (key: string) => {
    setFloorsState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const floorsEval = evaluateFloors(floorsState);

  const handleSave = () => {
    const updated: M2GDailyLog = {
      id: dailyLog?.id || `log-${today}`,
      user_id: dailyLog?.user_id || 'local-user',
      date: today,
      clima,
      bioma,
      sleep_hours: sleepHours,
      water_liters: waterLiters,
      movement_minutes: floorsState.movimento ? 30 : 0,
      reading_minutes: floorsState.leitura ? 20 : 0,
      prayer_completed: floorsState.altar,
      zero_alcohol: floorsState.sobriedade,
      pisos_completed_count: floorsEval.completedCount,
      mode,
      kernel_status: dailyLog?.kernel_status || 'none',
      journal_short: journalShort,
    };

    setDailyLog(updated);
    onClose();
  };

  return (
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
      <div
        style={{
          background: '#0F172A',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 16,
          maxWidth: 580,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: 24,
          color: '#F8FAFC',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sun color="#D4AF37" size={24} />
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                Registro Diário & Pisos Vitais
              </h2>
              <span style={{ fontSize: 12, color: '#94A3B8' }}>{today} · Ritual Ágil (&lt; 2 min)</span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94A3B8',
              cursor: 'pointer',
              padding: 4,
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Clima Slider */}
        <div style={{ marginBottom: 20, background: '#1E293B', padding: 14, borderRadius: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
            <span style={{ fontWeight: 600 }}>Clima Interno (1 a 10): <strong>{clima}</strong></span>
            <span style={{ color: clima <= 3 ? '#EF4444' : '#38BDF8', fontSize: 12 }}>
              {CLIMA_LABELS[clima]}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={clima}
            onChange={(e) => setClima(Number(e.target.value))}
            style={{ width: '100%', accentColor: clima <= 3 ? '#EF4444' : '#D4AF37' }}
          />
        </div>

        {/* Bioma */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
            Bioma / Cenário Psicológico Atual
          </label>
          <select
            value={bioma}
            onChange={(e) => setBioma(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 6,
              background: '#1E293B',
              color: '#F8FAFC',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {BIOMAS_DISPONIVEIS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* Os 6 Pisos Inegociáveis */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}>
              <Heart size={16} color="#10B981" />
              Pisos da Fase 0 ({floorsEval.completedCount} de 6 cumpridos)
            </div>
            <span style={{ fontSize: 11, color: '#94A3B8' }}>
              Base biológica inegociável (INV-04)
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {PISOS_FASE_0.map((piso) => {
              const checked = Boolean(floorsState[piso.key]);
              return (
                <div
                  key={piso.key}
                  onClick={() => toggleFloor(piso.key)}
                  style={{
                    background: checked ? 'rgba(16, 185, 129, 0.12)' : '#1E293B',
                    border: checked ? '1px solid #10B981' : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 8,
                    padding: 10,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {}} // handled by parent div
                    style={{ marginTop: 2, accentColor: '#10B981' }}
                  />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: checked ? '#F8FAFC' : '#CBD5E1' }}>
                      {piso.name}
                    </div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{piso.metric}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Journal Curto (Item 49) */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
            Micro-Journaling (Item 49 — Síntese reflexiva em 1 parágrafo)
          </label>
          <textarea
            value={journalShort}
            onChange={(e) => setJournalShort(e.target.value)}
            placeholder="O que foi essencial hoje? Qual é o único ajuste necessário para amanhã?"
            rows={3}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 6,
              background: '#1E293B',
              color: '#F8FAFC',
              border: '1px solid rgba(255,255,255,0.1)',
              resize: 'vertical',
              boxSizing: 'border-box',
              fontSize: 13,
            }}
          />
        </div>

        {/* Disclaimer INV-11 & INV-04 */}
        <div style={{ fontSize: 11, color: '#64748B', marginBottom: 20, textAlign: 'center' }}>
          💡 <strong>Princípio INV-04 &amp; INV-11:</strong> Pisos não geram XP. Dias difíceis não reiniciam contadores nem punem o usuário.
        </div>

        {/* Footer Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '8px 16px',
              borderRadius: 6,
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#94A3B8',
              cursor: 'pointer',
            }}
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={handleSave}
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
            Registrar Dia
          </button>
        </div>
      </div>
    </div>
  );
};

export default DailyCheckinModal;
