import React from 'react';
import { Bot, RefreshCw, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  tenantId: string;
  onTenantChange: (tenantId: string) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  tenantId,
  onTenantChange,
  onRefresh,
  isRefreshing,
}) => {
  return (
    <header className="glass-panel navbar animate-fade-in">
      <div className="nav-brand">
        <div className="nav-brand-logo">
          <Bot size={24} />
        </div>
        <div>
          <h1 className="nav-brand-title">Enterprise AI Support Agent</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            Operator & Intelligence Control Console
          </p>
        </div>
      </div>

      <div className="nav-controls">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--accent-emerald)' }}>
          <ShieldCheck size={16} />
          <span>System Healthy</span>
        </div>

        <select
          className="tenant-select"
          value={tenantId}
          onChange={(e) => onTenantChange(e.target.value)}
        >
          <option value="tenant-1">Tenant: tenant-1 (Slalom)</option>
          <option value="tenant-2">Tenant: tenant-2 (Acme Corp)</option>
          <option value="tenant-3">Tenant: tenant-3 (Global Retail)</option>
        </select>

        <button
          className="btn"
          style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
          onClick={onRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw size={16} className={isRefreshing ? 'spin' : ''} />
          Refresh
        </button>
      </div>
    </header>
  );
};
