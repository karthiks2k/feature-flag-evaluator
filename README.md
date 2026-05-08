# Feature Flag Evaluator

A React application for managing and evaluating feature flags with rule-based targeting.

## How to Run It

### Prerequisites
- Node.js 14+
- npm or yarn

### Installation & Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# The app will open at http://localhost:3000
```

### Build for Production

```bash
npm run build
```

---

### Core Features
- **Feature Flag Management** — View and edit 4 sample feature flags (New Checkout, Dark Mode, New Dashboard, Referral Banner)
- **Rule-Based Evaluation** — Each flag contains multiple rules with:
  - Conditions (attribute matching with `eq`, `neq`, `contains` operators)
  - Variants (different outcomes)
   - Priority-based rule ordering
  - Status tracking (active/draft/archived)
- **User Context Evaluation** — Input user attributes (country, plan, role, etc.) to evaluate which variant each flag resolves to
- **Interactive UI**:
  - Expand/collapse individual flags
  - Bulk expand/collapse all flags
  - Edit rules inline (add/remove conditions, adjust variants)
  - Reorder rules with up/down controls
  - Real-time evaluation results display
- **Local Storage Persistence** — Flags are saved to browser localStorage

---

## What You Would Do Next (Given More Time)

### 1. **Search & Filter** 
   - Add search functionality to filter flags by key or title
   - Add filter buttons (All/Enabled/Disabled) to focus on specific flag states
   - Show empty state messaging when no flags match search criteria

### 2. **Flag Toggle Control**
   - Introduce the enable/disable toggle switch on each flag card
   - Show ON/OFF status with visual indicators
   - Persist toggle state to localStorage

### 3. **Multi-Operator Conditions**
   - Full support for `neq` (not equal) and `contains` operators in the UI
   - Add regex operator for pattern matching

### 4. **Import/Export**
   - Export flags as JSON or CSV for backup/migration
   - Import flags from other environments or external sources
   - CSV bulk editing for rules

### 5. **Better Condition Builder**
   - Drag-and-drop rule reordering
   - Condition grouping with AND/OR logic

### 6. **API Integration**
   - Backend sync: fetch/save flags from a server
   - Real-time collaboration (WebSocket updates)
   - Permissions & role-based access control

### 7. **Mobile**
   - Responsive design for mobile/tablet

---

### Architecture
- **Types** (`featureFlag.ts`) — Single `Rule` interface with `conditions[]`, replacing the old `if`/`then` union
- **Data** (`flags.ts`) — Structured flags with `title`, `variants` dictionary, and rich rule metadata
- **Evaluator** (`evaluateFlag.ts`) — Sorts rules by priority, evaluates conditions with operator support
- **Components**:
  - `FeatureFlagEvaluator` — Main container managing flags and state
  - `FeatureFlagCard` — Flag header with expand/collapse and rule list
  - `FeatureFlagRuleRow` — Individual rule editor with condition management
  - `FeatureFlagEvaluatorPanel` — Right sidebar for entering user context and viewing results

---

## Project Structure

```
src/
├── components/
│   ├── FeatureFlagEvaluator.tsx          # Main container
│   ├── FeatureFlagCard.tsx               # Flag card with rules
│   ├── FeatureFlagRuleRow.tsx            # Individual rule editor
│   ├── FeatureFlagEvaluatorPanel.tsx     # Context input & results
│   └── FeatureFlagEvaluator.module.css   # Styles
├── data/
│   └── flags.ts                          # Sample feature flags
├── types/
│   └── featureFlag.ts                    # Type definitions
├── utils/
│   └── evaluateFlag.ts                   # Evaluation logic
├── App.tsx
└── index.tsx
```

---

## Stack

- **React** 18+ with hooks
- **TypeScript** for type safety
- **CSS Modules** for styling
- **localStorage** for persistence

---

## Notes

- Rule priority determines evaluation order; lower priority = evaluated first
- Default rule (empty conditions) acts as catch-all fallback
- All flag changes are persisted to localStorage automatically
- The evaluate button toggles the right panel to test rules with custom context



