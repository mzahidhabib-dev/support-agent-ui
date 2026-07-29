import { useState } from 'react';
import { useSupportData } from './hooks/useSupportData';
import { Navbar } from './components/Navbar';
import { DecisionQueue } from './components/DecisionQueue';
import { HandoffViewer } from './components/HandoffViewer';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { TicketConsole } from './components/TicketConsole';
import { ShieldAlert, UserCheck, BarChart3, Terminal } from 'lucide-react';

export function App() {
  const [tenantId, setTenantId] = useState<string>('tenant-1');
  const [activeTab, setActiveTab] = useState<'decisions' | 'handoffs' | 'analytics' | 'console'>('decisions');

  const { decisions, handoffs, metrics, isRefreshing, refreshData, approveDecision } = useSupportData(tenantId);

  return (
    <div className="app-container">
      <Navbar
        tenantId={tenantId}
        onTenantChange={setTenantId}
        onRefresh={refreshData}
        isRefreshing={isRefreshing}
      />

      <nav className="tabs-nav">
        <button
          className={`tab-btn ${activeTab === 'decisions' ? 'active' : ''}`}
          onClick={() => setActiveTab('decisions')}
        >
          <ShieldAlert size={18} />
          HITL Decision Queue ({decisions.length})
        </button>

        <button
          className={`tab-btn ${activeTab === 'handoffs' ? 'active' : ''}`}
          onClick={() => setActiveTab('handoffs')}
        >
          <UserCheck size={18} />
          Escalation Handoffs ({handoffs.length})
        </button>

        <button
          className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart3 size={18} />
          FinOps & Quality Analytics
        </button>

        <button
          className={`tab-btn ${activeTab === 'console' ? 'active' : ''}`}
          onClick={() => setActiveTab('console')}
        >
          <Terminal size={18} />
          Live Test Console
        </button>
      </nav>

      <main>
        {activeTab === 'decisions' && (
          <DecisionQueue decisions={decisions} onApprove={approveDecision} />
        )}

        {activeTab === 'handoffs' && (
          <HandoffViewer handoffs={handoffs} />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsDashboard metrics={metrics} />
        )}

        {activeTab === 'console' && (
          <TicketConsole tenantId={tenantId} onTicketProcessed={refreshData} />
        )}
      </main>
    </div>
  );
}

export default App;
