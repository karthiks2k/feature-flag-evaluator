import { FeatureFlag } from '../types/featureFlag';

export const featureFlags: FeatureFlag[] = [
  {
    key: 'new_checkout',
    title: 'New Checkout Flow',
    enabled: true,
    variants: {
      variant_a: 'New flow with savings',
      variant_b: 'New flow without savings',
      control: 'Current checkout',
    },
    rules: [
      {
        id: 'rule-nc-1',
        description: 'Pro users in UK get variant A',
        conditions: [
          { key: 'country', operator: 'eq', value: 'UK' },
          { key: 'plan', operator: 'eq', value: 'pro' },
        ],
        variant: 'variant_a',
        percentage: 100,
        priority: 1,
        status: 'active',
      },
      {
        id: 'rule-nc-2',
        description: 'All UK users get variant B',
        conditions: [
          { key: 'country', operator: 'eq', value: 'UK' },
        ],
        variant: 'variant_b',
        percentage: 100,
        priority: 2,
        status: 'active',
      },
      {
        id: 'rule-nc-default',
        description: 'Default behavior',
        conditions: [],
        variant: 'control',
        percentage: 100,
        priority: 999,
        status: 'active',
      },
    ],
  },
  {
    key: 'dark_mode',
    title: 'Dark Mode',
    enabled: true,
    variants: {
      enabled: 'Dark mode on',
      disabled: 'Dark mode off',
    },
    rules: [
      {
        id: 'rule-dm-1',
        description: 'Pro plan users get dark mode',
        conditions: [
          { key: 'plan', operator: 'eq', value: 'pro' },
        ],
        variant: 'enabled',
        percentage: 100,
        priority: 1,
        status: 'active',
      },
      {
        id: 'rule-dm-2',
        description: 'Beta users get dark mode',
        conditions: [
          { key: 'beta_user', operator: 'eq', value: 'true' },
        ],
        variant: 'enabled',
        percentage: 100,
        priority: 2,
        status: 'active',
      },
      {
        id: 'rule-dm-default',
        description: 'Default behavior',
        conditions: [],
        variant: 'disabled',
        percentage: 100,
        priority: 999,
        status: 'active',
      },
    ],
  },
  {
    key: 'new_dashboard',
    title: 'New Dashboard',
    enabled: false,
    variants: {
      show: 'New dashboard visible',
      hide: 'Legacy dashboard',
    },
    rules: [
      {
        id: 'rule-nd-1',
        description: 'Admin users see new dashboard',
        conditions: [
          { key: 'role', operator: 'eq', value: 'admin' },
        ],
        variant: 'show',
        percentage: 100,
        priority: 1,
        status: 'active',
      },
      {
        id: 'rule-nd-default',
        description: 'Default behavior',
        conditions: [],
        variant: 'hide',
        percentage: 100,
        priority: 999,
        status: 'active',
      },
    ],
  },
  {
    key: 'referral_banner',
    title: 'Referral Banner',
    enabled: true,
    variants: {
      show_banner: 'Referral banner visible',
      hidden: 'No banner',
    },
    rules: [
      {
        id: 'rule-rb-1',
        description: 'Free US users see referral banner',
        conditions: [
          { key: 'country', operator: 'eq', value: 'US' },
          { key: 'plan', operator: 'eq', value: 'free' },
        ],
        variant: 'show_banner',
        percentage: 100,
        priority: 1,
        status: 'active',
      },
      {
        id: 'rule-rb-2',
        description: 'Free CA users see referral banner',
        conditions: [
          { key: 'country', operator: 'eq', value: 'CA' },
          { key: 'plan', operator: 'eq', value: 'free' },
        ],
        variant: 'show_banner',
        percentage: 100,
        priority: 2,
        status: 'active',
      },
      {
        id: 'rule-rb-default',
        description: 'Default behavior',
        conditions: [],
        variant: 'hidden',
        percentage: 100,
        priority: 999,
        status: 'active',
      },
    ],
  },
];
