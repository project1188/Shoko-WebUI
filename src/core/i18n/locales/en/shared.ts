const enShared = {
  'shared.actionsModal.title': 'Actions',
  'shared.actionsModal.runningAction': 'Running action "{{name}}"',
  'shared.actionsModal.plexTokenInvalidated': 'Plex token invalidated!',
} as const;

export type SharedKey = keyof typeof enShared;

export default enShared;
