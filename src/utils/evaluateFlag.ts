import { FeatureFlag, Rule, isDefaultRule } from '../types/featureFlag';

export interface EvalResult {
  variant: string;
  ruleIndex: number;
  rule: Rule;
  disabled: boolean;
}

export const evaluateFlag = (flag: FeatureFlag, context: Record<string, string>): EvalResult => {
  const sortedRules = [...flag.rules].sort((a, b) => a.priority - b.priority);

  if (!flag.enabled) {
    const defaultRule = sortedRules.find(isDefaultRule);
    const ruleIndex = defaultRule ? flag.rules.indexOf(defaultRule) : -1;
    return {
      variant: defaultRule ? defaultRule.variant : 'disabled',
      ruleIndex,
      rule: defaultRule ?? sortedRules[sortedRules.length - 1],
      disabled: true,
    };
  }

  for (const rule of sortedRules) {
    if (isDefaultRule(rule)) {
      return { variant: rule.variant, ruleIndex: flag.rules.indexOf(rule), rule, disabled: false };
    }

    const allMatch = rule.conditions.every(({ key, operator, value }) => {
      if (operator === 'eq') return context[key] === value;
      if (operator === 'neq') return context[key] !== value;
      if (operator === 'contains') return context[key]?.includes(value) ?? false;
      return false;
    });

    if (allMatch) {
      return { variant: rule.variant, ruleIndex: flag.rules.indexOf(rule), rule, disabled: false };
    }
  }

  return { variant: 'no-match', ruleIndex: -1, rule: flag.rules[flag.rules.length - 1], disabled: false };
}
