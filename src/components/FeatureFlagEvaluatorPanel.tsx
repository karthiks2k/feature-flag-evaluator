import React from 'react';
import styles from './FeatureFlagEvaluator.module.css';
import { FeatureFlag, isDefaultRule } from '../types/featureFlag';
import { EvalResult } from '../utils/evaluateFlag';

export interface ContextRow {
  key: string;
  value: string;
}

interface FeatureFlagEvaluatorPanelProps {
  contextRows: ContextRow[];
  visibleFlags: FeatureFlag[];
  evalResults: Record<string, EvalResult>;
  hasContext: boolean;
  onClose: () => void;
  onAddContextRow: () => void;
  onUpdateContextRow: (index: number, field: 'key' | 'value', value: string) => void;
  onRemoveContextRow: (index: number) => void;
  onClearContext: () => void;
}

export const FeatureFlagEvaluatorPanel = ({
  contextRows,
  visibleFlags,
  evalResults,
  hasContext,
  onClose,
  onAddContextRow,
  onUpdateContextRow,
  onRemoveContextRow,
  onClearContext,
}: FeatureFlagEvaluatorPanelProps) => {
  return (
    <aside className={styles.ffeEvalPanel} aria-label="Flag evaluator">
      <div className={styles.ffeEvalPanelHeader}>
        <span className={styles.ffeEvalPanelTitle}>User Context</span>
        <button className={styles.ffeIconBtn} onClick={onClose} aria-label="Close panel" title="Close">
          ✕
        </button>
      </div>

      <p className={styles.ffeEvalPanelHint}>
        Enter attributes to evaluate all flags. The first matching rule wins.
      </p>

      <div className={styles.ffeEvalContextRows}>
        {contextRows.map((row, index) => (
          <div key={index} className={styles.ffeEvalContextRow}>
            <input
              className={`${styles.ffeEditInput} ${styles.ffeEditInputSm}`}
              value={row.key}
              onChange={(event) => onUpdateContextRow(index, 'key', event.target.value)}
              placeholder="key"
              aria-label="Context key"
            />
            <span className={styles.ffeConditionEq}>=</span>
            <input
              className={`${styles.ffeEditInput} ${styles.ffeEditInputSm}`}
              value={row.value}
              onChange={(event) => onUpdateContextRow(index, 'value', event.target.value)}
              placeholder="value"
              aria-label="Context value"
            />
            <button
              className={`${styles.ffeIconBtn} ${styles.ffeIconBtnDanger}`}
              onClick={() => onRemoveContextRow(index)}
              aria-label="Remove row"
              title="Remove"
            >
              x
            </button>
          </div>
        ))}
      </div>

      <div className={styles.ffeEvalContextActions}>
        <button className={styles.ffeAddConditionBtn} onClick={onAddContextRow}>
          + Add attribute
        </button>
        <button className={styles.ffeTextBtn} onClick={onClearContext}>
          Clear
        </button>
      </div>

      {hasContext && (
        <>
          <div className={styles.ffeEvalDivider} />
          <div className={styles.ffeEvalResultsLabel}>Results</div>
          <div className={styles.ffeEvalResults}>
            {visibleFlags.map((flag) => {
              const result = evalResults[flag.key];

              if (!result) {
                return null;
              }

              return (
                <div key={flag.key} className={`${styles.ffeEvalResult}${result.disabled ? ` ${styles.ffeEvalResultDisabled}` : ''}`}>
                  <span className={styles.ffeEvalResultKey}>{flag.key}</span>
                  <div className={styles.ffeEvalResultDetail}>
                    <span className={styles.ffeRuleVariant}>{result.variant}</span>
                    {result.disabled ? (
                      <span className={styles.ffeEvalResultNote}>flag is OFF</span>
                    ) : result.ruleIndex >= 0 ? (
                      <span className={styles.ffeEvalResultNote}>
                        matched rule {result.ruleIndex + 1}
                        {!isDefaultRule(result.rule) && (
                          <>
                            {' '}— {result.rule.conditions.map(({ key, value }) => `${key}=${value}`).join(', ')}
                          </>
                        )}
                        {isDefaultRule(result.rule) && ' (default)'}
                      </span>
                    ) : (
                      <span className={`${styles.ffeEvalResultNote} ${styles.ffeEvalResultNoteWarn}`}>no rule matched</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </aside>
  );
};
