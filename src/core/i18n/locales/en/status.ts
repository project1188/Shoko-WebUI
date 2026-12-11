const enStatus = {
  'status.failed.body': 'The server process is still running, so you can restart it from here.',
  'status.failed.button': 'Restart Server',
  'status.failed.cannotRestart':
    'This server cannot restart itself. Restart Shoko Server by hand once the problem is fixed.',
  'status.failed.databaseBlocked': 'Database blocked: {{reason}}',
  'status.failed.headline': 'Shoko failed to start',
  'status.failed.helpPrefix': 'Still stuck? Hop on our',
  'status.failed.helpSuffix': 'and share the message above.',
  'status.failed.managePlugins': 'Manage Plugins',
  'status.failed.pluginHelp': 'If a plugin is the cause, you can disable, update or uninstall it under Manage Plugins.',
  'status.failed.title': 'Failed to Start | Shoko',
  'status.failed.unknownReason': 'Unknown reason',
  'status.loading.headline': 'Checking server status…',
  'status.loading.title': 'Checking… | Shoko',
  'status.mascotAlt': 'mascot',
  'status.offline.activity': 'Retrying automatically…',
  'status.offline.body':
    'The server stopped responding. This usually means it crashed or the connection to it dropped.',
  'status.offline.bodyTimeout':
    'The server didn\'t come back within 3 minutes of restarting. It may still be starting, or something went wrong.',
  'status.offline.button': 'Retry Now',
  'status.offline.headline': 'Shoko appears to be offline',
  'status.offline.title': 'Offline | Shoko',
  'status.offline.whisper': 'You can also retry manually. Automatic checks keep running either way.',
  'status.restarting.headline': 'Shoko is restarting…',
  'status.restarting.statusFallback': 'Waiting for the server to come back…',
  'status.restarting.title': 'Restarting… | Shoko',
  'status.restarting.whisper': 'This may take a moment.',
  'status.shutdown.body':
    'The server process has stopped. To use Shoko again, start Shoko Server on the host machine, then retry the connection.',
  'status.shutdown.button': 'Retry Connection',
  'status.shutdown.headline': 'Shoko has shut down',
  'status.shutdown.title': 'Shut Down | Shoko',
  'status.shuttingDown.activity': 'Waiting for the server to stop…',
  'status.shuttingDown.headline': 'Shoko is shutting down…',
  'status.shuttingDown.title': 'Shutting Down… | Shoko',
  'status.starting.activity': 'This may take a moment.',
  'status.starting.headline': 'Shoko is starting up…',
  'status.starting.statusFallback': 'Preparing…',
  'status.starting.title': 'Starting… | Shoko',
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
