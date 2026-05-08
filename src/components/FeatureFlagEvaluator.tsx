import React, { useEffect, useState } from 'react';
import { FeatureFlag } from '../types/featureFlag';
import { featureFlags as initialFlags } from '../data/flags';
import { evaluateFlag, EvalResult } from '../utils/evaluateFlag';
import {FeatureFlagCard} from './FeatureFlagCard';
import { ContextRow, FeatureFlagEvaluatorPanel } from './FeatureFlagEvaluatorPanel';
import styles from './FeatureFlagEvaluator.module.css';

const STORAGE_FLAGS = 'ffe:flags';

const DEFAULT_CONTEXT_ROWS: ContextRow[] = [
  { key: 'country', value: 'UK' },
  { key: 'plan', value: 'pro' },
];

const readStoredJson = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

const writeStoredJson = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage failures.
  }
};

const buildUserContext = (contextRows: ContextRow[]) => {
  return contextRows.reduce<Record<string, string>>((context, { key, value }) => {
    const trimmedKey = key.trim();
    if (trimmedKey) {
      context[trimmedKey] = value.trim();
    }
    return context;
  }, {});
};

export const FeatureFlagEvaluator = () => {
  const [flags, setFlags] = useState<FeatureFlag[]>(() => readStoredJson(STORAGE_FLAGS, initialFlags));
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(() => new Set(initialFlags.map((flag) => flag.key)));
  const [panelOpen, setPanelOpen] = useState(false);
  const [contextRows, setContextRows] = useState<ContextRow[]>(DEFAULT_CONTEXT_ROWS);

  useEffect(() => {
    writeStoredJson(STORAGE_FLAGS, flags);
  }, [flags]);

  const userContext = buildUserContext(contextRows);
  const hasContext = Object.keys(userContext).length > 0;

  const addContextRow = () => {
    setContextRows((current) => [...current, { key: '', value: '' }]);
  };

  const updateContextRow = (index: number, field: 'key' | 'value', value: string) => {
    setContextRows((current) =>
      current.map((row, rowIndex) => (rowIndex === index ? { ...row, [field]: value } : row))
    );
  };

  const removeContextRow = (index: number) => {
    setContextRows((current) => current.filter((_, rowIndex) => rowIndex !== index));
  };

  const clearContext = () => {
    setContextRows([{ key: '', value: '' }]);
  };

  const updateFlag = (updated: FeatureFlag) => {
    setFlags((prev) => prev.map((f) => (f.key === updated.key ? updated : f)));
  };

  const toggleExpand = (key: string) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const expandAll = () => {
    setExpandedKeys(new Set(flags.map((f) => f.key)));
  };

  const collapseAll = () => {
    setExpandedKeys(new Set());
  };

  const visibleFlags = flags;

  const enabledCount = flags.filter((f) => f.enabled).length;
  const disabledCount = flags.length - enabledCount;

  const evalResults: Record<string, EvalResult> = {};
  if (panelOpen && hasContext) {
    visibleFlags.forEach((flag) => {
      evalResults[flag.key] = evaluateFlag(flag, userContext);
    });
  }

  return (
    <div className={`${styles.ffeWorkspace}${panelOpen ? ` ${styles.ffeWorkspacePanelOpen}` : ''}`}>
      <div className={styles.ffeRoot}>
        <div className={styles.ffeHeader}>
          <h1 className={styles.ffeTitle}>🚩 Feature Flags</h1>
          <div className={styles.ffeSummary}>
            <span className={`${styles.ffeSummaryItem} ${styles.ffeSummaryItemOn}`}>{enabledCount} on</span>
            <span className={styles.ffeSummarySep}>/</span>
            <span className={`${styles.ffeSummaryItem} ${styles.ffeSummaryItemOff}`}>{disabledCount} off</span>
          </div>
          <button
            className={`${styles.ffeEvalToggle}${panelOpen ? ` ${styles.ffeEvalToggleActive}` : ''}`}
            onClick={() => setPanelOpen((v) => !v)}
            aria-pressed={panelOpen}
            title="Toggle evaluator panel"
          >
            ⚡ Evaluate
          </button>
        </div>

        <div className={styles.ffeToolbar}>
          <div className={styles.ffeExpandGroup}>
            <button className={styles.ffeTextBtn} onClick={expandAll}>Expand all</button>
            <button className={styles.ffeTextBtn} onClick={collapseAll}>Collapse all</button>
          </div>
        </div>

        <div className={styles.ffeList}>
          {visibleFlags.map((flag) => (
            <FeatureFlagCard
              key={flag.key}
              flag={flag}
              expanded={expandedKeys.has(flag.key)}
              onToggleExpand={() => toggleExpand(flag.key)}
              onUpdateFlag={updateFlag}
              evalResult={evalResults[flag.key] ?? null}
            />
          ))}
        </div>
      </div>

      {panelOpen && (
        <FeatureFlagEvaluatorPanel
          contextRows={contextRows}
          visibleFlags={visibleFlags}
          evalResults={evalResults}
          hasContext={hasContext}
          onClose={() => setPanelOpen(false)}
          onAddContextRow={addContextRow}
          onUpdateContextRow={updateContextRow}
          onRemoveContextRow={removeContextRow}
          onClearContext={clearContext}
        />
      )}
    </div>
  );
};

