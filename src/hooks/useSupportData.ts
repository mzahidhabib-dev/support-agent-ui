/**
 * src/hooks/useSupportData.ts
 * Custom React hook for polling and managing real-time Support Agent operator data.
 */

import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/api';
import type { DecisionCard, HandoffBrief, SupportMetricsResponse } from '../types';

export function useSupportData(tenantId: string) {
  const [decisions, setDecisions] = useState<DecisionCard[]>([]);
  const [handoffs, setHandoffs] = useState<HandoffBrief[]>([]);
  const [metrics, setMetrics] = useState<SupportMetricsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchData = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const [decisionsData, handoffsData, metricsData] = await Promise.all([
        apiService.getPendingDecisions(tenantId),
        apiService.getHandoffs(tenantId),
        apiService.getMetrics(tenantId),
      ]);
      setDecisions(decisionsData);
      setHandoffs(handoffsData);
      setMetrics(metricsData);
    } catch (err) {
      console.error('Error fetching support data:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [tenantId]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // 10s auto refresh
    return () => clearInterval(interval);
  }, [fetchData]);

  const approveDecision = async (decisionId: number, approved: boolean) => {
    try {
      await apiService.approveDecision(tenantId, decisionId, approved);
      await fetchData();
    } catch (err) {
      console.error('Failed to update decision card:', err);
    }
  };

  return {
    decisions,
    handoffs,
    metrics,
    loading,
    isRefreshing,
    refreshData: fetchData,
    approveDecision,
  };
}
