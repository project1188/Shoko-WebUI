import type { LogsKey } from '@/core/i18n/locales/en/logs';
import type { TranslationValue } from '@/core/i18n/types';

const zhLogs: Record<LogsKey, TranslationValue> = {
  'logs.download.failed': '下载日志失败。',
  'logs.download.tooltip': '下载日志',
  'logs.pageTitle': '日志 | Shoko',
  'logs.row.hideException': '隐藏异常',
  'logs.row.showException': '显示异常',
  'logs.scrollToBottom.disable': '禁用滚动到底部',
  'logs.scrollToBottom.enable': '启用滚动到底部',
  'logs.search.empty': '没有匹配的服务器日志条目。',
  'logs.search.emptyHint': '请尝试其他关键词或清除筛选条件。',
  'logs.search.searching': '正在搜索服务器日志...',
  'logs.search.searchingHint': '搜索范围涵盖完整日志历史，而不仅是实时日志。',
  'logs.title': '日志',
};

export default zhLogs;
