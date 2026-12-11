const enLogs = {
  'logs.download.failed': 'Failed to download logs.',
  'logs.download.tooltip': 'Download logs',
  'logs.filters.hideLevel': 'Hide {{level}} logs',
  'logs.filters.showLevel': 'Show {{level}} logs',
  'logs.level.critical': 'Critical',
  'logs.level.debug': 'Debug',
  'logs.level.error': 'Error',
  'logs.level.information': 'Information',
  'logs.level.none': 'None',
  'logs.level.trace': 'Trace',
  'logs.level.warning': 'Warning',
  'logs.pageTitle': 'Logs | Shoko',
  'logs.row.hideException': 'Hide exception',
  'logs.row.showException': 'Show exception',
  'logs.scrollToBottom.disable': 'Disable scroll to bottom',
  'logs.scrollToBottom.enable': 'Enable scroll to bottom',
  'logs.search.empty': 'No server log entries match your search.',
  'logs.search.emptyHint': 'Try different keywords or clear the filters.',
  'logs.search.readingFile': 'Reading log file...',
  'logs.search.fileEmpty': 'This log file has no entries.',
  'logs.search.loadFailed': 'Failed to load log entries.',
  'logs.search.searching': 'Searching server logs...',
  'logs.search.searchingHint': 'This covers the full log history, not just the live tail.',
  'logs.subtitle.liveTail': {
    one: '{{count}} line in the live tail',
    other: '{{count}} lines in the live tail',
  },
  'logs.subtitle.searching': 'Searching the full log history on the server',
  'logs.subtitle.viewingFile': 'Viewing {{name}}',
  'logs.title': 'Logs',
} as const;

export type LogsKey = keyof typeof enLogs;

export default enLogs;
