import type { StatusKey } from '@/core/i18n/locales/en/status';
import type { TranslationValue } from '@/core/i18n/types';

const zhStatus: Record<StatusKey, TranslationValue> = {
  'status.failed.databaseBlocked': '数据库被阻止：{{reason}}',
  'status.failed.helpPrefix': '仍然无法解决？来我们的',
  'status.failed.helpSuffix': '并分享上方的消息。',
  'status.failed.unknownReason': '未知原因',
  'status.mascotAlt': '吉祥物',
  'status.unsupported.blocked': '你不能通过！',
  'status.unsupported.daily':
    '如果你使用的是 Shoko Server 的每日版，应将服务器更新到最新的每日版。如果你不想更新服务器，请找到可用的 Web UI 每日版并手动降级到该版本。',
  'status.unsupported.forceUpdate': '强制更新至稳定版 Web UI',
  'status.unsupported.helpPrefix': '仍然需要帮助？来我们的',
  'status.unsupported.helpSuffix': '服务器并提供上方的错误信息。',
  'status.unsupported.incompatibleVersion': '看起来你正在使用的 Web UI 版本与你已安装的 Shoko Server 版本不兼容。',
  'status.unsupported.minimumServerVersion': '支持的最低服务器版本：',
  'status.unsupported.serverVersion': '服务器版本：',
  'status.unsupported.stableHighlight': '强制更新至稳定版 Web UI',
  'status.unsupported.stablePrefix': '如果你运行的是稳定版 Shoko Server，请选择',
  'status.unsupported.stableSuffix': '按钮，让 Shoko 下载可与你的 Shoko Server 版本配合使用的 Web UI 最新稳定版。',
  'status.unsupported.stop': '停止！',
  'status.unsupported.title': '不支持的版本 | Shoko',
  'status.unsupported.unreadableVersion':
    '我们无法读取你的 Shoko Server 版本，因此无法确认它与此 Web UI 版本兼容。不报告版本的服务器不受支持。',
  'status.unsupported.webuiVersion': 'Web UI 版本：',
};

export default zhStatus;
