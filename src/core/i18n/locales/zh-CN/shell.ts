import type { ShellKey } from '@/core/i18n/locales/en/shell';
import type { TranslationValue } from '@/core/i18n/types';

const zhShell: Record<ShellKey, TranslationValue> = {
  'shell.anidbBan.at': '于',
  'shell.anidbBan.body.banned': '被临时封禁',
  'shell.anidbBan.body.prefix': '看起来你因为连接尝试过多而',
  'shell.anidbBan.body.suffix': '。这种情况时有发生，只需等待临时封禁到期即可。',
  'shell.anidbBan.checkOn': 'Shoko 将在以下时间自动检查你的封禁状态：',
  'shell.anidbBan.docsLink': 'AniDB 封禁 | Shoko 文档',
  'shell.anidbBan.learnMore': '点击下方链接了解更多信息，以及如何尽量减少 AniDB 封禁的发生。',
  'shell.avatar': '头像',
  'shell.checkingForUpdates': '正在检查更新',
  'shell.dashboardSettings': '仪表盘设置',
  'shell.discord': 'Discord',
  'shell.docs': '文档',
  'shell.github': 'GitHub',
  'shell.logOut': '退出登录',
  'shell.nav.actions': '操作',
  'shell.nav.collection': '收藏',
  'shell.nav.dashboard': '仪表盘',
  'shell.nav.log': '日志',
  'shell.nav.settings': '设置',
  'shell.nav.utilities': '工具',
  'shell.noInternetConnection': '无网络连接',
  'shell.serverUpdateAvailable': '有可用的服务端更新',
  'shell.utilities.duplicateFiles': '重复文件',
  'shell.utilities.fileSearch': '文件搜索',
  'shell.utilities.missingEpisodes': '缺失剧集',
  'shell.utilities.releaseManagement': '发布管理',
  'shell.utilities.relocateFiles': '整理文件',
  'shell.utilities.seriesWithoutFiles': '无文件系列',
  'shell.utilities.unrecognizedFiles': '未识别文件',
  'shell.webuiUpdateAvailable': '有可用的 WebUI 更新',
};

export default zhShell;
