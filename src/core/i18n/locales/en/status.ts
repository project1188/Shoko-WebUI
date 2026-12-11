const enStatus = {
  'status.failed.databaseBlocked': 'Database blocked: {{reason}}',
  'status.failed.helpPrefix': 'Still stuck? Hop on our',
  'status.failed.helpSuffix': 'and share the message above.',
  'status.failed.unknownReason': 'Unknown reason',
  'status.mascotAlt': 'mascot',
  'status.unsupported.blocked': 'You Shall Not Pass!',
  'status.unsupported.daily':
    'If you are using the daily version of Shoko Server, you should update your server to the latest daily. If you do not want to update your server, find the daily Web UI version which works and manually downgrade to it.',
  'status.unsupported.forceUpdate': 'Force update to Stable Web UI',
  'status.unsupported.helpPrefix': 'Still need help? Hop on our',
  'status.unsupported.helpSuffix': 'server and provide the above error.',
  'status.unsupported.incompatibleVersion':
    'It looks like you\'re attempting to use a version of the Web UI that is not compatible with the version of Shoko Server you have installed.',
  'status.unsupported.minimumServerVersion': 'Minimum Supported Server Version:',
  'status.unsupported.serverVersion': 'Server Version:',
  'status.unsupported.stableHighlight': 'Force Update to Stable Web UI',
  'status.unsupported.stablePrefix': 'If you are running the stable version of Shoko Server, select the',
  'status.unsupported.stableSuffix':
    'button to have Shoko download the latest stable version of the Web UI which will work with your version of Shoko Server.',
  'status.unsupported.stop': 'STOP!',
  'status.unsupported.title': 'Unsupported Version | Shoko',
  'status.unsupported.unreadableVersion':
    'We are unable to read the version of your Shoko Server, so we cannot confirm it is compatible with this version of the Web UI. Servers that do not report their version are not supported.',
  'status.unsupported.webuiVersion': 'Web UI Version:',
} as const;

export type StatusKey = keyof typeof enStatus;

export default enStatus;
