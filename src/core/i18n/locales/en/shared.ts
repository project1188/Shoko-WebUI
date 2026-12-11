const enShared = {
  'shared.actionsModal.title': 'Actions',
  'shared.actionsModal.tabs.anidb': 'AniDB',
  'shared.actionsModal.tabs.images': 'Images',
  'shared.actionsModal.tabs.import': 'Import',
  'shared.actionsModal.tabs.plex': 'Plex',
  'shared.actionsModal.tabs.shoko': 'Shoko',
  'shared.actionsModal.tabs.tmdb': 'TMDB',
  'shared.actionsModal.runningAction': 'Running action "{{name}}"',
  'shared.actionsModal.plexTokenInvalidated': 'Plex token invalidated!',
} as const;

export type SharedKey = keyof typeof enShared;

export default enShared;
