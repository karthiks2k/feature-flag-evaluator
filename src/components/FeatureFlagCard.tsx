import React from 'react';
import styles from './FeatureFlagEvaluator.module.css';
import { Condition, FeatureFlag, Rule, isDefaultRule } from '../types/featureFlag';
import { EvalResult } from '../utils/evaluateFlag';
import { FeatureFlagRuleRow } from './FeatureFlagRuleRow';

interface FeatureFlagCardProps {
  flag: FeatureFlag;
  expanded: boolean;
  evalResult: EvalResult | null;
  onToggleExpand: () => void;
  onUpdateFlag: (updated: FeatureFlag) => void;
}

export const FeatureFlagCard = ({
  flag,
  expanded,
  evalResult,
  onToggleExpand,
  onUpdateFlag,
}: FeatureFlagCardProps) => {
  const conditionalRules = flag.rules.filter((r) => !isDefaultRule(r));
  const defaultRule = flag.rules.find(isDefaultRule);

  const updateRule = (index: number, updatedRule: Rule) => {
    onUpdateFlag({
      ...flag,
      rules: flag.rules.map((rule, ruleIndex) => (ruleIndex === index ? updatedRule : rule)),
    });
  };

  const moveRule = (index: number, direction: -1 | 1) => {
    const reorderedRules = [...flag.rules];
    const nextIndex = index + direction;

    if (nextIndex < 0 || nextIndex >= reorderedRules.length) {
      return;
    }

    [reorderedRules[index], reorderedRules[nextIndex]] = [reorderedRules[nextIndex], reorderedRules[index]];
    onUpdateFlag({ ...flag, rules: reorderedRules });
  };

  const removeRule = (index: number) => {
    onUpdateFlag({
      ...flag,
      rules: flag.rules.filter((_, ruleIndex) => ruleIndex !== index),
    });
  };

  const addConditionalRule = () => {
    const prefix = flag.key.split('_').map((w) => w[0]).join('');
    const newRule: Rule = {
      id: `rule-${prefix}-${conditionalRules.length + 1}`,
      description: '',
      conditions: [{ key: '', operator: 'eq', value: '' } as Condition],
      variant: 'variant',
      percentage: 100,
      priority: conditionalRules.length + 1,
      status: 'active',
    };
    const defaultRuleIndex = flag.rules.findIndex(isDefaultRule);
    const nextRules = [...flag.rules];

    if (defaultRuleIndex >= 0) {
      nextRules.splice(defaultRuleIndex, 0, newRule);
    } else {
      nextRules.push(newRule);
    }

    onUpdateFlag({ ...flag, rules: nextRules });
  };

  return (
    <div className={`${styles.ffeCard} ${flag.enabled ? styles.ffeCardEnabled : styles.ffeCardDisabled}${evalResult ? ` ${styles.ffeCardEvaluated}` : ''}`}>
      <button className={styles.ffeCardHeader} onClick={onToggleExpand} aria-expanded={expanded}>
        <div className={styles.ffeCardHeaderLeft}>
          <span className={styles.ffeFlagKey}>{flag.key}</span>
          <span className={`${styles.ffeStatusBadge} ${flag.enabled ? styles.ffeStatusBadgeOn : styles.ffeStatusBadgeOff}`}>
            {flag.enabled ? 'ON' : 'OFF'}
          </span>
          {evalResult && (
            <span className={`${styles.ffeEvalBadge}${evalResult.disabled ? ` ${styles.ffeEvalBadgeDisabled}` : ''}`}>
              -&gt; <strong>{evalResult.variant}</strong>
              {!evalResult.disabled && evalResult.ruleIndex >= 0 && (
                <span className={styles.ffeEvalBadgeRule}> (rule {evalResult.ruleIndex + 1})</span>
              )}
            </span>
          )}
        </div>
        <div className={styles.ffeCardHeaderRight}>
          <span className={styles.ffeRuleCount}>
            {conditionalRules.length} rule{conditionalRules.length !== 1 ? 's' : ''}
            {defaultRule && ' + default'}
          </span>
          <span className={styles.ffeChevron} aria-hidden="true">
            {expanded ? '▲' : '▼'}
          </span>
        </div>
      </button>

      {expanded && (
        <div className={styles.ffeCardBody}>
          <div className={styles.ffeRulesHeader}>
            <span className={styles.ffeRulesLabel}>Rules (evaluated top to bottom)</span>
            <button className={styles.ffeAddRuleBtn} onClick={addConditionalRule}>
              + Add rule
            </button>
          </div>
          <div className={styles.ffeRulesList}>
            {flag.rules.map((rule, index) => (
              <FeatureFlagRuleRow
                key={index}
                rule={rule}
                index={index}
                isFirst={index === 0}
                isLast={index === flag.rules.length - 1}
                isMatched={evalResult !== null && evalResult.ruleIndex === index}
                onMoveUp={() => moveRule(index, -1)}
                onMoveDown={() => moveRule(index, 1)}
                onRemove={() => removeRule(index)}
                onUpdate={(updatedRule) => updateRule(index, updatedRule)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
