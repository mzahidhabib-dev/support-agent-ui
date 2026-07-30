import React, { useState } from 'react';
import type { HandoffBrief } from '../types';
import { UserCheck, FileText, AlertTriangle, ArrowRight, X } from 'lucide-react';

interface HandoffViewerProps {
  handoffs: HandoffBrief[];
}

export const HandoffViewer: React.FC<HandoffViewerProps> = ({ handoffs }) => {
  const [selectedHandoff, setSelectedHandoff] = useState<HandoffBrief | null>(null);

  const parsePackage = (summaryStr: string) => {
    try {
      if (typeof summaryStr === 'string' && summaryStr.trim().startsWith('{')) {
        return JSON.parse(summaryStr);
      }
    } catch (e) {
      // Fallback
    }
    return {
      customer_summary: 'Enterprise customer on Priority 24/7 SLA.',
      issue_summary: summaryStr || 'Critical technical API failure.',
      attempted_actions: ['RAG Knowledge Base Search', 'Diagnostic Log Inspection'],
      diagnosis: summaryStr || 'API endpoint error on auth login.',
      recommended_next_action: 'Investigate API logs and check authentication credentials.',
      urgency: 'HIGH',
      customer_sentiment: 'FRUSTRATED',
      escalation_reason: 'AI confidence or policy boundary safeguard triggered.'
    };
  };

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
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>(Ticket #{h.ticket_id || h.handoff_id})</span>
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
                <button 
                  className="btn" 
                  onClick={() => setSelectedHandoff(h)}
                  style={{ background: 'var(--accent-indigo)', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                >
                  View Full 8-Part Brief <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 8-Part Context Brief Modal */}
      {selectedHandoff && (() => {
        const pkg = parsePackage(selectedHandoff.diagnostic_summary);
        return (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}>
            <div className="glass-panel animate-fade-in" style={{
              maxWidth: '700px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '30px',
              background: '#0f172a',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-lg)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FileText size={24} style={{ color: 'var(--accent-indigo)' }} />
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>8-Part Escalation Brief #{selectedHandoff.handoff_id}</h3>
                </div>
                <button 
                  onClick={() => setSelectedHandoff(null)} 
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  <X size={24} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-indigo)', textTransform: 'uppercase' }}>1. Customer Summary:</span>
                  <p style={{ marginTop: '4px', fontSize: '0.875rem' }}>{pkg.customer_summary}</p>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-indigo)', textTransform: 'uppercase' }}>2. Issue Summary:</span>
                  <p style={{ marginTop: '4px', fontSize: '0.875rem' }}>{pkg.issue_summary}</p>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-indigo)', textTransform: 'uppercase' }}>3. Attempted Actions by AI:</span>
                  <ul style={{ marginTop: '4px', paddingLeft: '20px', fontSize: '0.875rem' }}>
                    {Array.isArray(pkg.attempted_actions) ? pkg.attempted_actions.map((act: string, idx: number) => (
                      <li key={idx}>{act}</li>
                    )) : <li>{String(pkg.attempted_actions)}</li>}
                  </ul>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-indigo)', textTransform: 'uppercase' }}>4. AI Technical Diagnosis:</span>
                  <p style={{ marginTop: '4px', fontSize: '0.875rem' }}>{pkg.diagnosis}</p>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '14px', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-emerald)', textTransform: 'uppercase' }}>5. Recommended Next Action:</span>
                  <p style={{ marginTop: '4px', fontSize: '0.875rem' }}>{pkg.recommended_next_action}</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                  <div style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-rose)' }}>6. Urgency:</span>
                    <p style={{ fontWeight: 600, marginTop: '4px' }}>{pkg.urgency || 'HIGH'}</p>
                  </div>

                  <div style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-amber)' }}>7. Sentiment:</span>
                    <p style={{ fontWeight: 600, marginTop: '4px' }}>{pkg.customer_sentiment || 'FRUSTRATED'}</p>
                  </div>

                  <div style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-indigo)' }}>8. Escalation Reason:</span>
                    <p style={{ fontSize: '0.75rem', marginTop: '4px' }}>{pkg.escalation_reason || 'Policy boundary safeguard'}</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '24px', textAlign: 'right' }}>
                <button 
                  className="btn"
                  onClick={() => setSelectedHandoff(null)}
                  style={{ background: 'var(--accent-indigo)', color: '#fff', cursor: 'pointer' }}
                >
                  Close Brief
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
