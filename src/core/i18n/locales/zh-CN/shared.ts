import type { SharedKey } from '@/core/i18n/locales/en/shared';
import type { TranslationValue } from '@/core/i18n/types';

const zhShared: Record<SharedKey, TranslationValue> = {
  'shared.actionsModal.title': '操作',
  'shared.actionsModal.runningAction': '正在运行操作“{{name}}”',
  'shared.actionsModal.plexTokenInvalidated': 'Plex 令牌已失效！',
};

export default zhShared;
