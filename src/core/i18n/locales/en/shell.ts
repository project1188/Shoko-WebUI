const enShell = {
  'shell.anidbBan.at': 'at',
  'shell.anidbBan.body.banned': 'temporarily banned',
  'shell.anidbBan.body.prefix': 'It looks like you\'ve been ',
  'shell.anidbBan.body.suffix':
    ' for excessive connection attempts. It happens and just means you’ll need to wait a bit for the temporary ban to expire.',
  'shell.anidbBan.checkOn': 'Shoko will automatically check your ban status on:',
  'shell.anidbBan.detected': 'AniDB {{type}} Ban Detected!',
  'shell.anidbBan.docsLink': 'AniDB Ban | Shoko Docs',
  'shell.anidbBan.learnMore':
    'Click the link below to learn more and how you can minimize the chances of an AniDB Ban.',
  'shell.anidbBan.modalHeader': 'AniDB {{type}} Ban Detected',
  'shell.appName': 'Shoko',
  'shell.avatar': 'avatar',
  'shell.checkingForUpdates': 'Checking for updates',
  'shell.dashboardSettings': 'Dashboard Settings',
  'shell.discord': 'Discord',
  'shell.docs': 'Docs',
  'shell.github': 'GitHub',
  'shell.logOut': 'Log out',
  'shell.nav.actions': 'Actions',
  'shell.nav.collection': 'Collection',
  'shell.nav.dashboard': 'Dashboard',
  'shell.nav.log': 'Log',
  'shell.nav.schedule': 'Schedule',
  'shell.nav.settings': 'Settings',
  'shell.nav.utilities': 'Utilities',
  'shell.noInternetConnection': 'No Internet Connection',
  'shell.queueCount': 'Queue Count: {{count}}',
  'shell.serverUpdateAvailable': 'Server Update Available',
  'shell.utilities.duplicateFiles': 'Duplicate Files',
  'shell.utilities.fileSearch': 'File Search',
  'shell.utilities.missingEpisodes': 'Missing Episodes',
  'shell.utilities.releaseManagement': 'Release Management',
  'shell.utilities.relocateFiles': 'Relocate Files',
  'shell.utilities.seriesWithoutFiles': 'Series Without Files',
  'shell.utilities.unrecognizedFiles': 'Unrecognized Files',
  'shell.webuiUpdateAvailable': 'WebUI Update Available',
} as const;

export type ShellKey = keyof typeof enShell;

export default enShell;
