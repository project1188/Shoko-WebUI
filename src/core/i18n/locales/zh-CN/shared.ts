import type { SharedKey } from '@/core/i18n/locales/en/shared';
import type { TranslationValue } from '@/core/i18n/types';

const zhShared: Record<SharedKey, TranslationValue> = {
  'shared.actionsModal.title': '操作',
  'shared.actionsModal.tabs.anidb': 'AniDB',
  'shared.actionsModal.tabs.images': '图片',
  'shared.actionsModal.tabs.import': '导入',
  'shared.actionsModal.tabs.plex': 'Plex',
  'shared.actionsModal.tabs.shoko': 'Shoko',
  'shared.actionsModal.tabs.tmdb': 'TMDB',
  'shared.actionsModal.runningAction': '正在运行操作“{{name}}”',
  'shared.actionsModal.plexTokenInvalidated': 'Plex 令牌已失效！',
};

export default zhShared;
