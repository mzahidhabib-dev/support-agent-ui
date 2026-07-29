/**
 * src/services/api.ts
 * Modular REST API client service for Support Agent backend.
 */

import type { DecisionCard, HandoffBrief, SupportMetricsResponse, TicketSubmitResponse } from '../types';

const API_BASE_URL = 'http://localhost:8000';

class SupportApiClient {
  private getHeaders(tenantId: string): HeadersInit {
    return {
      'Content-Type': 'application/json',
      'X-Tenant-ID': tenantId,
    };
  }

  async submitTicket(tenantId: string, message: string): Promise<TicketSubmitResponse> {
    const res = await fetch(`${API_BASE_URL}/v1/support/tickets`, {
      method: 'POST',
      headers: this.getHeaders(tenantId),
      body: JSON.stringify({ message, channel: 'operator_console' }),
    });
    if (!res.ok) throw new Error(`Ticket submission failed: ${res.statusText}`);
    return res.json();
  }

  async getPendingDecisions(tenantId: string): Promise<DecisionCard[]> {
    const res = await fetch(`${API_BASE_URL}/v1/support/decisions`, {
      headers: this.getHeaders(tenantId),
    });
    if (!res.ok) throw new Error(`Failed fetching decisions: ${res.statusText}`);
    const data = await res.json();
    return data.decisions || [];
  }

  async approveDecision(tenantId: string, decisionId: number, approved: boolean): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/v1/support/decisions/${decisionId}/approve`, {
      method: 'POST',
      headers: this.getHeaders(tenantId),
      body: JSON.stringify({ approved }),
    });
    if (!res.ok) throw new Error(`Decision update failed: ${res.statusText}`);
  }

  async getHandoffs(tenantId: string): Promise<HandoffBrief[]> {
    const res = await fetch(`${API_BASE_URL}/v1/support/handoffs`, {
      headers: this.getHeaders(tenantId),
    });
    if (!res.ok) throw new Error(`Failed fetching handoffs: ${res.statusText}`);
    const data = await res.json();
    return data.handoffs || [];
  }

  async getMetrics(tenantId: string): Promise<SupportMetricsResponse> {
    const res = await fetch(`${API_BASE_URL}/v1/support/metrics`, {
      headers: this.getHeaders(tenantId),
    });
    if (!res.ok) throw new Error(`Failed fetching metrics: ${res.statusText}`);
    return res.json();
  }
}

export const apiService = new SupportApiClient();
