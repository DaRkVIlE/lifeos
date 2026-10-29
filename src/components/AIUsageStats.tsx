import React from 'react';

export const AIUsageStats: React.FC = () => {
  return (
    <div style={{ padding: '24px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
      <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 600, color: '#F8FAFC' }}>
        AI Usage & Telemetry
      </h3>
      <p style={{ margin: 0, fontSize: '13px', color: '#94A3B8' }}>
        Telemetry and token metrics will be displayed here as assistant interactions are logged.
      </p>
    </div>
  );
};

export default AIUsageStats;
