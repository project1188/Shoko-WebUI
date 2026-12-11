const enLogs = {
  'logs.download.failed': 'Failed to download logs.',
  'logs.download.tooltip': 'Download logs',
  'logs.pageTitle': 'Logs | Shoko',
  'logs.row.hideException': 'Hide exception',
  'logs.row.showException': 'Show exception',
  'logs.scrollToBottom.disable': 'Disable scroll to bottom',
  'logs.scrollToBottom.enable': 'Enable scroll to bottom',
  'logs.search.empty': 'No server log entries match your search.',
  'logs.search.emptyHint': 'Try different keywords or clear the filters.',
  'logs.search.searching': 'Searching server logs...',
  'logs.search.searchingHint': 'This covers the full log history, not just the live tail.',
  'logs.title': 'Logs',
} as const;

export type LogsKey = keyof typeof enLogs;

export default enLogs;
