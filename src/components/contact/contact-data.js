import { IconFileAnalytics, IconKey, IconScan, IconShieldCheck } from '@tabler/icons-react';

export const AVATARS = [1, 2, 3].map((n) => `/home/cta/avatar-${n}.jpg`);

export const AUDIENCE_VALUE = '5.3K';

export const STATS = [
  { key: 'manualTasks', value: '82%' },
  { key: 'consistency', value: '99.9%' },
  { key: 'assets', value: '520K+' },
];

export const SECURITY_FEATURES = [
  { key: 'soc2', icon: IconShieldCheck },
  { key: 'oauth', icon: IconKey },
  { key: 'audit', icon: IconFileAnalytics },
  { key: 'sso', icon: IconScan },
];
