export type ConditionOperator = 'eq' | 'neq' | 'contains';
export type RuleStatus = 'active' | 'draft' | 'archived';

export interface Condition {
  key: string;
  operator: ConditionOperator;
  value: string;
}

export interface Rule {
  id: string;
  description: string;
  conditions: Condition[];
  variant: string;
  percentage: number;
  priority: number;
  status: RuleStatus;
}

export interface FeatureFlag {
  key: string;
  title: string;
  enabled: boolean;
  variants: Record<string, string>;
  rules: Rule[];
}

export const isDefaultRule = (rule: Rule): boolean => rule.conditions.length === 0;
