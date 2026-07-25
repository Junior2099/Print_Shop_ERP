import React from 'react';

export const StatCard = ({ title, value, icon: Icon, color = 'var(--primary)', subtitle, trend }) => {
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{title}</span>
        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '0.2rem', color: 'var(--text-primary)' }}>
          {value}
        </h3>
        {subtitle && (
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.2rem' }}>
            {subtitle}
          </span>
        )}
      </div>
      {Icon && (
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '12px',
          backgroundColor: `${color}15`,
          color: color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Icon size={26} />
        </div>
      )}
    </div>
  );
};
