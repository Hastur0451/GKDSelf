import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups from './globalGroups';

export default defineGkdSubscription({
  id: 826401,
  name: 'GKD 自用去广告规则 (小米/HyperOS 优化)',
  version: 0,
  author: 'Hastur0451',
  checkUpdateUrl: './gkd.version.json5',
  supportUri: 'https://github.com/Hastur0451/GKDSelf',
  categories,
  globalGroups,
  apps: await batchImportApps(`${import.meta.dirname}/apps`),
});
