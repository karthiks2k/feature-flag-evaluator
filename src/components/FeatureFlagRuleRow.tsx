import React, { useState } from 'react';
import styles from './FeatureFlagEvaluator.module.css';
import { Condition, Rule, isDefaultRule } from '../types/featureFlag';

type ConditionDraft = Condition;

export interface FeatureFlagRuleRowProps {
  rule: Rule;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  isMatched: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
  onUpdate: (rule: Rule) => void;
}

export const FeatureFlagRuleRow = ({
  rule,
  index,
  isFirst,
  isLast,
  isMatched,
  onMoveUp,
  onMoveDown,
  onRemove,
  onUpdate,
}: FeatureFlagRuleRowProps) => {
  const [editing, setEditing] = useState(false);
  const [draftVariant, setDraftVariant] = useState('');
  const [draftConditions, setDraftConditions] = useState<ConditionDraft[]>([]);

  const startEdit = () => {
    setDraftVariant(rule.variant);
    setDraftConditions(rule.conditions.map((c) => ({ ...c })));
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
  }

  const saveEdit = () => {
    onUpdate({
      ...rule,
      variant: draftVariant.trim() || rule.variant,
      conditions: draftConditions.filter(({ key }) => key.trim() !== ''),
    });
    setEditing(false);
  };

  const addCondition = () => {
    setDraftConditions((current) => [...current, { key: '', operator: 'eq', value: '' }]);
  };

  const updateCondition = (indexToUpdate: number, field: keyof ConditionDraft, value: string) => {
    setDraftConditions((current) =>
      current.map((condition, conditionIndex) =>
        conditionIndex === indexToUpdate ? { ...condition, [field]: value } : condition
      )
    );
  };

  const removeCondition = (indexToRemove: number) => {
    setDraftConditions((current) => current.filter((_, conditionIndex) => conditionIndex !== indexToRemove));
  };

  if (editing) {
    return (
      <div className={`${styles.ffeRule} ${styles.ffeRuleEditing} ${isDefaultRule(rule) ? styles.ffeRuleDefault : styles.ffeRuleConditional}`}>
        <span className={styles.ffeRuleIndex}>{index + 1}</span>

        {!isDefaultRule(rule) && (
          <div className={styles.ffeEditConditions}>
            <span className={`${styles.ffeRuleBadge} ${styles.ffeRuleBadgeIf}`}>if</span>
            <div className={styles.ffeEditConditionsList}>
              {draftConditions.map((condition, conditionIndex) => (
                <div key={conditionIndex} className={styles.ffeEditConditionRow}>
                  <input
                    className={`${styles.ffeEditInput} ${styles.ffeEditInputSm}`}
                    value={condition.key}
                    onChange={(event) => updateCondition(conditionIndex, 'key', event.target.value)}
                    placeholder="key"
                    aria-label="Condition key"
                  />
                  <span className={styles.ffeConditionEq}>=</span>
                  <input
                    className={`${styles.ffeEditInput} ${styles.ffeEditInputSm}`}
                    value={condition.value}
                    onChange={(event) => updateCondition(conditionIndex, 'value', event.target.value)}
                    placeholder="value"
                    aria-label="Condition value"
                  />
                  <button
                    className={`${styles.ffeIconBtn} ${styles.ffeIconBtnDanger}`}
                    onClick={() => removeCondition(conditionIndex)}
                    aria-label="Remove condition"
                    title="Remove condition"
                  >
                    x
                  </button>
                </div>
              ))}
              <button className={styles.ffeAddConditionBtn} onClick={addCondition}>
                + Add condition
              </button>
            </div>
          </div>
        )}

        {isDefaultRule(rule) && <span className={`${styles.ffeRuleBadge} ${styles.ffeRuleBadgeDefault}`}>default</span>}

        <span className={styles.ffeRuleArrow}>-&gt;</span>
        <input
          className={`${styles.ffeEditInput} ${styles.ffeEditInputVariant}`}
          value={draftVariant}
          onChange={(event) => setDraftVariant(event.target.value)}
          placeholder="variant"
          aria-label="Variant"
        />

        <div className={styles.ffeEditActions}>
          <button className={`${styles.ffeIconBtn} ${styles.ffeIconBtnSave}`} onClick={saveEdit} aria-label="Save" title="Save">
            ✓
          </button>
          <button className={`${styles.ffeIconBtn} ${styles.ffeIconBtnCancel}`} onClick={cancelEdit} aria-label="Cancel" title="Cancel">
            ✕
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.ffeRule} ${isDefaultRule(rule) ? styles.ffeRuleDefault : styles.ffeRuleConditional} ${styles.ffeRuleHoverable}${isMatched ? ` ${styles.ffeRuleMatched}` : ''}`}>
      <span className={styles.ffeRuleIndex}>{index + 1}</span>

      {isDefaultRule(rule) ? (
        <>
          <span className={`${styles.ffeRuleBadge} ${styles.ffeRuleBadgeDefault}`}>default</span>
          <span className={styles.ffeRuleArrow}>-&gt;</span>
          <span className={styles.ffeRuleVariant}>{rule.variant}</span>
        </>
      ) : (
        <>
          <span className={`${styles.ffeRuleBadge} ${styles.ffeRuleBadgeIf}`}>if</span>
          <span className={styles.ffeRuleConditions}>
            {rule.conditions.map(({ key, operator, value }, conditionIndex) => (
              <span key={conditionIndex} className={styles.ffeCondition}>
                <span className={styles.ffeConditionKey}>{key}</span>
                <span className={styles.ffeConditionEq}>{operator}</span>
                <span className={styles.ffeConditionVal}>{value}</span>
                {conditionIndex < rule.conditions.length - 1 && <span className={styles.ffeConditionAnd}>AND</span>}
              </span>
            ))}
          </span>
          <span className={styles.ffeRuleArrow}>-&gt;</span>
          <span className={styles.ffeRuleVariant}>{rule.variant}</span>
        </>
      )}

      <div className={styles.ffeRuleControls}>
        <button className={styles.ffeIconBtn} onClick={onMoveUp} disabled={isFirst} aria-label="Move up" title="Move up">
          ↑
        </button>
        <button className={styles.ffeIconBtn} onClick={onMoveDown} disabled={isLast} aria-label="Move down" title="Move down">
          ↓
        </button>
        <button className={styles.ffeIconBtn} onClick={startEdit} aria-label="Edit rule" title="Edit rule">
          ✎
        </button>
        <button className={`${styles.ffeIconBtn} ${styles.ffeIconBtnDanger}`} onClick={onRemove} aria-label="Remove rule" title="Remove rule">
          x
        </button>
      </div>
    </div>
  );
};
