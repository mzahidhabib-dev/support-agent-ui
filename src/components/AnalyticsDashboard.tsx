import React from 'react';
import type { SupportMetricsResponse } from '../types';
import { Award, DollarSign, AlertCircle, BookOpen, Activity } from 'lucide-react';

interface AnalyticsDashboardProps {
  metrics: SupportMetricsResponse | null;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ metrics }) => {
  if (!metrics) {
    return (
      <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>Loading Support Analytics & FinOps metrics...</p>
      </div>
    );
  }

  const { resolution_metrics, finops_metrics, active_incidents, knowledge_gaps } = metrics;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Support Operations & FinOps Intelligence</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Real-time Verified Resolution Rates, FinOps cost efficiency, platform incidents, and documentation gaps
        </p>
      </div>

      {/* Top FinOps & Quality Cards */}
      <div className="grid-cards">
        <div className="glass-panel metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Verified Resolution Rate</span>
            <Award size={20} style={{ color: 'var(--accent-emerald)' }} />
          </div>
          <div className="metric-value" style={{ color: 'var(--accent-emerald)' }}>
            {resolution_metrics.verified_resolution_rate}%
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            North Star Metric (Customer-Confirmed Resolutions)
          </p>
        </div>

        <div className="glass-panel metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Cost / Verified Resolution</span>
            <DollarSign size={20} style={{ color: 'var(--accent-indigo)' }} />
          </div>
          <div className="metric-value">
            ${finops_metrics.cost_per_verified_resolution_usd.toFixed(4)}
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Total AI Spend: ${finops_metrics.total_spend_usd.toFixed(4)}
          </p>
        </div>

        <div className="glass-panel metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Reopen / Quiet Failure Rate</span>
            <Activity size={20} style={{ color: 'var(--accent-amber)' }} />
          </div>
          <div className="metric-value" style={{ color: 'var(--accent-amber)' }}>
            {resolution_metrics.reopen_rate}%
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            False Resolution Rate: {resolution_metrics.false_resolution_rate}%
          </p>
        </div>
      </div>

      {/* Incidents & Knowledge Gaps Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
        {/* Active Incidents */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <AlertCircle size={20} style={{ color: 'var(--accent-rose)' }} />
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Active Platform Incidents ({active_incidents.length})</h3>
          </div>

          {active_incidents.length === 0 ? (
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No active platform incidents detected.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {active_incidents.map((inc) => (
                <div key={inc.incident_id} style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--accent-rose)' }}>{inc.incident_id}</span>
                    <span className="badge badge-rose">{inc.status}</span>
                  </div>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)' }}>Topic: {inc.issue_topic}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Signature: {inc.error_signature} ({inc.affected_tickets.length} tickets grouped)</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Knowledge Gaps */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <BookOpen size={20} style={{ color: 'var(--accent-amber)' }} />
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Documentation Gaps Flagged ({knowledge_gaps.length})</h3>
          </div>

          {knowledge_gaps.length === 0 ? (
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>No documentation gaps detected.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {knowledge_gaps.map((gap, idx) => (
                <div key={idx} style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.8125rem', color: 'var(--accent-amber)' }}>Topic: {gap.topic}</span>
                    <span className="badge badge-amber">Conf: {gap.search_confidence}%</span>
                  </div>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', marginBottom: '4px' }}>Question: "{gap.question}"</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)' }}>Rec: {gap.recommendation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
