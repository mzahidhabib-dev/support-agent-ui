import React from 'react';
import type { HandoffBrief } from '../types';
import { UserCheck, FileText, AlertTriangle, ArrowRight } from 'lucide-react';

interface HandoffViewerProps {
  handoffs: HandoffBrief[];
}

export const HandoffViewer: React.FC<HandoffViewerProps> = ({ handoffs }) => {
  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Context-Preserving Escalation Handoff Briefs</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Complete 8-part context packages for human agents (eliminates customer repetition)
          </p>
        </div>
        <span className="badge badge-indigo">{handoffs.length} Escalations Recorded</span>
      </div>

      {handoffs.length === 0 ? (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          <UserCheck size={40} style={{ margin: '0 auto 12px', color: 'var(--accent-indigo)' }} />
          <p>No human escalation handoffs recorded yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {handoffs.map((h) => (
            <div key={h.handoff_id} className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FileText size={20} style={{ color: 'var(--accent-indigo)' }} />
                  <span style={{ fontWeight: 600, fontSize: '1rem' }}>Handoff #{h.handoff_id}</span>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>(Ticket #{h.ticket_id})</span>
                </div>
                <span className="badge badge-amber">{h.status}</span>
              </div>

              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', marginBottom: '16px' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-indigo)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Diagnostic Summary & Root Cause:
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                  {h.diagnostic_summary || 'Multi-turn technical issue escalated to tier-2 human operator.'}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: 'var(--accent-rose)' }}>
                  <AlertTriangle size={16} />
                  <span>Customer repetition eliminated (Full transcript & state attached)</span>
                </div>
                <button className="btn" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                  View Full 8-Part Brief <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
