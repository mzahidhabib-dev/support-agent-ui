/**
 * src/types/index.ts
 * Strongly-typed domain interfaces for Support Agent Operator Dashboard.
 */

export interface DecisionCard {
  decision_id: number;
  tenant_id: string;
  action: string;
  approval_status: 'PENDING' | 'WAITING_FOR_HUMAN' | 'APPROVED' | 'REJECTED';
  created_at: string;
}

export interface HandoffBrief {
  handoff_id: number;
  ticket_id: number | string;
  diagnostic_summary: string;
  status: string;
  created_at: string;
}

export interface ResolutionMetrics {
  total_tickets: number;
  verified_resolution_rate: number;
  false_resolution_rate: number;
  reopen_rate: number;
  repeat_contact_rate: number;
}

export interface FinOpsMetrics {
  total_spend_usd: number;
  total_tickets: number;
  verified_resolutions: number;
  cost_per_ticket_usd: number;
  cost_per_verified_resolution_usd: number;
  daily_budget_cap_usd: number;
  budget_exceeded: boolean;
}

export interface Incident {
  incident_id: string;
  tenant_id: string;
  error_signature: string;
  issue_topic: string;
  status: string;
  affected_tickets: string[];
  created_at: number;
}

export interface KnowledgeGap {
  tenant_id: string;
  question: string;
  search_confidence: number;
  topic: string;
  is_gap_flagged: boolean;
  recommendation: string;
  timestamp: number;
}

export interface SupportMetricsResponse {
  resolution_metrics: ResolutionMetrics;
  finops_metrics: FinOpsMetrics;
  active_incidents: Incident[];
  knowledge_gaps: KnowledgeGap[];
}

export interface TicketSubmitResponse {
  status: string;
  tenant_id: string;
  ticket_status: string;
  intent: string;
  severity: string;
  urgency: string;
  response_text: string;
  decision_id?: number;
  citations: Array<{ page?: number; document_name?: string }>;
}
