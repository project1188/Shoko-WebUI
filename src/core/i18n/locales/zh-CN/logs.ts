import type { LogsKey } from '@/core/i18n/locales/en/logs';
import type { TranslationValue } from '@/core/i18n/types';

const zhLogs: Record<LogsKey, TranslationValue> = {
  'logs.download.failed': '下载日志失败。',
  'logs.download.tooltip': '下载日志',
  'logs.fileSelect.current': '当前',
  'logs.fileSelect.downloadOnly': '仅可下载',
  'logs.fileSelect.live': '实时',
  'logs.filters.hideLevel': '隐藏 {{level}} 日志',
  'logs.filters.showLevel': '显示 {{level}} 日志',
  'logs.legacy.description': '此日志文件为旧格式，无法显示。',
  'logs.legacy.download': '下载文件',
  'logs.level.critical': '严重',
  'logs.level.debug': '调试',
  'logs.level.error': '错误',
  'logs.level.information': '信息',
  'logs.level.none': '无',
  'logs.level.trace': '跟踪',
  'logs.level.warning': '警告',
  'logs.pageTitle': '日志 | Shoko',
  'logs.row.hideException': '隐藏异常',
  'logs.row.showException': '显示异常',
  'logs.scrollToBottom.disable': '禁用滚动到底部',
  'logs.scrollToBottom.enable': '启用滚动到底部',
  'logs.search.empty': '没有匹配的服务器日志条目。',
  'logs.search.emptyHint': '请尝试其他关键词或清除筛选条件。',
  'logs.search.readingFile': '正在读取日志文件...',
  'logs.search.fileEmpty': '此日志文件没有条目。',
  'logs.search.loadFailed': '加载日志条目失败。',
  'logs.search.searching': '正在搜索服务器日志...',
  'logs.search.searchingHint': '搜索范围涵盖完整日志历史，而不仅是实时日志。',
  'logs.subtitle.liveTail': '实时日志 {{count}} 行',
  'logs.subtitle.searching': '正在服务器上搜索完整日志历史',
  'logs.subtitle.viewingFile': '正在查看 {{name}}',
  'logs.title': '日志',
};

export default zhLogs;
