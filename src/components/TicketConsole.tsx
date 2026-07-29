import React, { useState } from 'react';
import { apiService } from '../services/api';
import type { TicketSubmitResponse } from '../types';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface TicketConsoleProps {
  tenantId: string;
  onTicketProcessed: () => void;
}

export const TicketConsole: React.FC<TicketConsoleProps> = ({ tenantId, onTicketProcessed }) => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TicketSubmitResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await apiService.submitTicket(tenantId, message);
      setResult(res);
      setMessage('');
      onTicketProcessed();
    } catch (err: any) {
      setError(err.message || 'Failed processing ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Live Inbound Ticket Simulator & Test Console</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Submit customer questions directly to test LangGraph classification, RAG retrieval, and HITL decision cards
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Inbound Support Message:
            </label>
            <textarea
              style={{
                width: '100%',
                height: '100px',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '12px',
                fontSize: '0.9375rem',
                outline: 'none',
                resize: 'vertical'
              }}
              placeholder="e.g. What is your refund policy and SLA response time? or Getting 500 internal server error on auth login endpoint"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-emerald"
            disabled={loading || !message.trim()}
            style={{ opacity: loading || !message.trim() ? 0.6 : 1 }}
          >
            <Send size={16} />
            {loading ? 'Processing via Groq AI...' : 'Submit Inbound Ticket'}
          </button>
        </form>

        {error && (
          <div style={{ marginTop: '20px', padding: '14px', background: 'rgba(244, 63, 94, 0.15)', border: '1px solid var(--accent-rose)', borderRadius: 'var(--radius-sm)', color: 'var(--accent-rose)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertCircle size={18} />
            <span style={{ fontSize: '0.875rem' }}>{error}</span>
          </div>
        )}

        {result && (
          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <CheckCircle2 size={20} style={{ color: 'var(--accent-emerald)' }} />
              <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Execution Pipeline Output</h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '16px' }}>
              <div style={{ background: 'var(--bg-secondary)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status:</span>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent-emerald)' }}>{result.ticket_status}</p>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Intent:</span>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent-indigo)' }}>{result.intent}</p>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Severity / Urgency:</span>
                <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent-amber)' }}>{result.severity} / {result.urgency}</p>
              </div>
            </div>

            <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-emerald)', marginBottom: '4px' }}>AI Grounded Response:</p>
              <p style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>{result.response_text}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
