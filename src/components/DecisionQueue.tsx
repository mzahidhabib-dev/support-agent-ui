import React from 'react';
import type { DecisionCard } from '../types';
import { ShieldAlert, CheckCircle, XCircle, Clock, Lock } from 'lucide-react';

interface DecisionQueueProps {
  decisions: DecisionCard[];
  onApprove: (decisionId: number, approved: boolean) => void;
}

export const DecisionQueue: React.FC<DecisionQueueProps> = ({ decisions, onApprove }) => {
  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>HITL Decision Card Approval Queue</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Real-time human approval required for high-risk autonomous support actions
          </p>
        </div>
        <span className="badge badge-amber">
          {decisions.filter(d => d.approval_status === 'WAITING_FOR_HUMAN' || d.approval_status === 'PENDING_APPROVAL').length} Pending Action
        </span>
      </div>

      {decisions.length === 0 ? (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          <CheckCircle size={40} style={{ margin: '0 auto 12px', color: 'var(--accent-emerald)' }} />
          <p>No pending decision cards. All high-risk actions have been resolved!</p>
        </div>
      ) : (
        <div className="grid-cards">
          {decisions.map((card) => {
            const isResolved = ['APPROVED', 'REJECTED', 'EXECUTED', 'SENT'].includes(card.approval_status);

            return (
              <div key={card.decision_id} className="glass-panel" style={{ padding: '20px', opacity: isResolved ? 0.75 : 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldAlert size={20} style={{ color: isResolved ? 'var(--text-muted)' : 'var(--accent-amber)' }} />
                    <span style={{ fontWeight: 600, fontSize: '0.9375rem' }}>Card #{card.decision_id}</span>
                  </div>
                  <span className={`badge ${isResolved ? 'badge-indigo' : 'badge-amber'}`}>
                    {card.approval_status}
                  </span>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Requested Action:</p>
                  <p style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--text-primary)', marginTop: '2px' }}>
                    {card.action}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  <Clock size={14} />
                  <span>Created: {new Date(card.created_at).toLocaleString()}</span>
                </div>

                {isResolved ? (
                  <div style={{ 
                    padding: '8px 12px', 
                    background: 'var(--bg-secondary)', 
                    borderRadius: 'var(--radius-sm)', 
                    textAlign: 'center',
                    fontSize: '0.8125rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}>
                    <Lock size={14} /> Action Locked ({card.approval_status})
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      className="btn btn-emerald"
                      style={{ flex: 1, justifyContent: 'center' }}
                      onClick={() => onApprove(card.decision_id, true)}
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>
                    <button
                      className="btn btn-rose"
                      style={{ flex: 1, justifyContent: 'center' }}
                      onClick={() => onApprove(card.decision_id, false)}
                    >
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
