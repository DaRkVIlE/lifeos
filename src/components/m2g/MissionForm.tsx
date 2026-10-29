import React, { useState, useMemo } from 'react';
import {
  M2G_ATTRIBUTES,
  RULER_LABELS,
  computeXp,
  computeRp,
  splitXp,
  validateMissionInput,
} from '../../lib/m2g';
import type {
  M2GAttribute,
  DifficultyRuler,
  UrgencyRuler,
  FearRuler,
  M2GTaskMeta,
} from '../../lib/m2g/types';
import { useM2GStore } from '../../stores/useM2GStore';
import { PT_BR } from '../../lib/m2g/i18n/pt-BR';
import { Shield, AlertTriangle, Zap, CheckCircle2, Split, HelpCircle } from 'lucide-react';

export interface MissionFormProps {
  taskId: string;
  initialMeta?: Partial<M2GTaskMeta>;
  onSave: (meta: Partial<M2GTaskMeta>) => void;
  onCancel: () => void;
}

export const MissionForm: React.FC<MissionFormProps> = ({
  taskId,
  initialMeta,
  onSave,
  onCancel,
}) => {
  const settings = useM2GStore((s) => s.settings);
  const phase = useM2GStore((s) => s.phase);

  const [d, setD] = useState<DifficultyRuler>((initialMeta?.d as DifficultyRuler) || 30);
  const [u, setU] = useState<UrgencyRuler>((initialMeta?.u as UrgencyRuler) || 30);
  const [f, setF] = useState<FearRuler>((initialMeta?.f as FearRuler) || 20);

  const [attrPrimary, setAttrPrimary] = useState<M2GAttribute>(
    initialMeta?.attr_primary || 'INT'
  );
  const [attrSecondary, setAttrSecondary] = useState<M2GAttribute | ''>(
    initialMeta?.attr_secondary || ''
  );

  const [minMission, setMinMission] = useState<string>(
    initialMeta?.min_mission || '5 min'
  );
  const [isEngineering, setIsEngineering] = useState<boolean>(
    initialMeta?.is_engineering || false
  );
  const [costsFloor, setCostsFloor] = useState<boolean>(
    initialMeta?.costs_floor || false
  );
  const [fearAction, setFearAction] = useState<'dividir' | 'apoiar' | undefined>(
    undefined
  );

  const [formErrors, setFormErrors] = useState<string[]>([]);

  // Preview calculations
  const previewXp = useMemo(() => {
    try {
      return computeXp(d, u, f);
    } catch {
      return 0;
    }
  }, [d, u, f]);

  const previewSplit = useMemo(() => {
    return splitXp(previewXp, Boolean(attrSecondary));
  }, [previewXp, attrSecondary]);

  const previewRp = useMemo(() => {
    try {
      return computeRp({
        xp: previewXp,
        isDaily: false,
        hasParent: false,
      });
    } catch {
      return 0;
    }
  }, [previewXp]);

  const isHighFear = f >= 70;
  const isPhase0 = phase === 0 || !settings?.xp_activated_at;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const input = {
      task_id: taskId,
      user_id: settings?.user_id || 'local-user',
      d,
      u,
      f,
      attr_primary: attrPrimary,
      attr_secondary: attrSecondary || null,
      min_mission: minMission,
      is_engineering: isEngineering,
      costs_floor: costsFloor,
      fear_action: fearAction,
    };

    const result = validateMissionInput(input);
    if (!result.valid) {
      setFormErrors(result.errors);
      return;
    }

    setFormErrors([]);
    onSave({
      task_id: taskId,
      d,
      u,
      f,
      d_initial: initialMeta?.d_initial || d,
      u_initial: initialMeta?.u_initial || u,
      f_initial: initialMeta?.f_initial || f,
      attr_primary: attrPrimary,
      attr_secondary: attrSecondary || null,
      min_mission: minMission,
      is_engineering: isEngineering,
      costs_floor: costsFloor,
      tags: initialMeta?.tags || [],
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: '#1E293B',
        borderRadius: 16,
        padding: 24,
        color: '#F8FAFC',
        border: '1px solid rgba(255,255,255,0.08)',
        maxWidth: 640,
        margin: '0 auto',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#D4AF37' }}>
          Parametrização M2G-I 6.1
        </h3>
        {isPhase0 && (
          <span
            style={{
              padding: '4px 10px',
              borderRadius: 12,
              fontSize: 11,
              fontWeight: 600,
              background: 'rgba(212,175,55,0.15)',
              color: '#D4AF37',
              border: '1px solid rgba(212,175,55,0.3)',
            }}
          >
            Fase 0 (Baseline: Pré-visualização sem crédito ativo)
          </span>
        )}
      </div>

      {formErrors.length > 0 && (
        <div
          style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid #EF4444',
            borderRadius: 8,
            padding: 12,
            marginBottom: 20,
          }}
        >
          {formErrors.map((err, i) => (
            <div key={i} style={{ color: '#FCA5A5', fontSize: 12, margin: '2px 0' }}>
              • {err}
            </div>
          ))}
        </div>
      )}

      {/* Sliders D/U/F */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
        {/* Dificuldade */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span>Dificuldade (D): <strong>{d}</strong></span>
            <span style={{ color: '#94A3B8' }}>{RULER_LABELS.difficulty[d]}</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={10}
            value={d}
            onChange={(e) => setD(Number(e.target.value) as DifficultyRuler)}
            style={{ width: '100%', accentColor: '#38BDF8' }}
          />
        </div>

        {/* Urgência */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span>Urgência (U): <strong>{u}</strong></span>
            <span style={{ color: '#94A3B8' }}>{RULER_LABELS.urgency[u]}</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={10}
            value={u}
            onChange={(e) => setU(Number(e.target.value) as UrgencyRuler)}
            style={{ width: '100%', accentColor: '#F59E0B' }}
          />
        </div>

        {/* Medo / Atrito */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
            <span>Medo / Atrito (F): <strong>{f}</strong></span>
            <span style={{ color: f >= 70 ? '#EF4444' : '#94A3B8' }}>
              {RULER_LABELS.fear[f]}
            </span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={10}
            value={f}
            onChange={(e) => setF(Number(e.target.value) as FearRuler)}
            style={{ width: '100%', accentColor: f >= 70 ? '#EF4444' : '#A855F7' }}
          />
        </div>
      </div>

      {/* Trava de Medo Alto (F >= 70) */}
      {isHighFear && (
        <div
          style={{
            background: 'rgba(239,68,68,0.12)',
            border: '1px solid #EF4444',
            borderRadius: 8,
            padding: 12,
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#EF4444', fontWeight: 600, fontSize: 13 }}>
            <AlertTriangle size={18} />
            Atrito Severo Detectado (F ≥ 70) — Escolha uma Ação Protetora:
          </div>
          <p style={{ fontSize: 12, color: '#CBD5E1', margin: '6px 0 10px 0' }}>
            Missões com medo alto paralisam a execução. A doutrina exige dividir a tarefa ou alistar apoio.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              onClick={() => setFearAction('dividir')}
              style={{
                flex: 1,
                padding: '6px 12px',
                borderRadius: 6,
                fontSize: 12,
                cursor: 'pointer',
                border: fearAction === 'dividir' ? '1px solid #38BDF8' : '1px solid rgba(255,255,255,0.1)',
                background: fearAction === 'dividir' ? 'rgba(56,189,248,0.2)' : 'transparent',
                color: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Split size={14} /> Dividir em Sub-missões
            </button>
            <button
              type="button"
              onClick={() => setFearAction('apoiar')}
              style={{
                flex: 1,
                padding: '6px 12px',
                borderRadius: 6,
                fontSize: 12,
                cursor: 'pointer',
                border: fearAction === 'apoiar' ? '1px solid #10B981' : '1px solid rgba(255,255,255,0.1)',
                background: fearAction === 'apoiar' ? 'rgba(16,185,129,0.2)' : 'transparent',
                color: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <HelpCircle size={14} /> Pedir Apoio Humano
            </button>
          </div>
        </div>
      )}

      {/* Atributos */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
            Atributo Primário (Obrigatório)
          </label>
          <select
            value={attrPrimary}
            onChange={(e) => setAttrPrimary(e.target.value as M2GAttribute)}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 6,
              background: '#0F172A',
              color: '#F8FAFC',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            {M2G_ATTRIBUTES.map((attr) => (
              <option key={attr} value={attr}>
                {attr} — {PT_BR.attributes[attr].name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
            Atributo Secundário (Opcional - 30%)
          </label>
          <select
            value={attrSecondary}
            onChange={(e) => setAttrSecondary(e.target.value as M2GAttribute | '')}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 6,
              background: '#0F172A',
              color: '#F8FAFC',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            <option value="">Nenhum (100% Primário)</option>
            {M2G_ATTRIBUTES.filter((a) => a !== attrPrimary).map((attr) => (
              <option key={attr} value={attr}>
                {attr} — {PT_BR.attributes[attr].name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Missão Mínima & Travas de Piso */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
          Missão Mínima Inegociável (2 a 12 min)
        </label>
        <input
          type="text"
          value={minMission}
          onChange={(e) => setMinMission(e.target.value)}
          placeholder="Ex: 5 min (abrir o editor e escrever 1 linha)"
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: 6,
            background: '#0F172A',
            color: '#F8FAFC',
            border: '1px solid rgba(255,255,255,0.15)',
            boxSizing: 'border-box',
          }}
        />
        <span style={{ fontSize: 11, color: '#64748B' }}>
          O micro-passo que remove a inércia mental no primeiro segundo de ação.
        </span>
      </div>

      {/* Trava de Piso Biológico */}
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
        <input
          type="checkbox"
          id="costs_floor"
          checked={costsFloor}
          onChange={(e) => setCostsFloor(e.target.checked)}
          style={{ width: 16, height: 16 }}
        />
        <label htmlFor="costs_floor" style={{ fontSize: 12, color: costsFloor ? '#EF4444' : '#CBD5E1' }}>
          Esta tarefa sacrifica sono, água ou pisos biológicos fundamentais (Item 40.3)?
        </label>
      </div>

      {/* Preview Card */}
      <div
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 8,
          padding: 12,
          marginBottom: 20,
          display: 'flex',
          justifyContent: 'space-around',
          textAlign: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: 11, color: '#94A3B8' }}>XP Previsto</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#38BDF8' }}>{previewXp}</div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#94A3B8' }}>Divisão Primário / Sec</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginTop: 4 }}>
            {attrPrimary}: {previewSplit.primary} XP
            {attrSecondary && ` | ${attrSecondary}: ${previewSplit.secondary} XP`}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#94A3B8' }}>RP Previsto</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#D4AF37' }}>{previewRp}</div>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
        <button
          type="button"
          onClick={onCancel}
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
          type="submit"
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
          Salvar Parametrização M2G
        </button>
      </div>
    </form>
  );
};

export default MissionForm;
