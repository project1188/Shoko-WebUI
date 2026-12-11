const enActions = {
  'actions.syncVotes.name': 'Sync AniDB Votes',
  'actions.syncVotes.info': 'Sync Series & Episode Votes from Shoko to AniDB.',
  'actions.syncMyList.name': 'OVERWRITE AniDB MyList',
  'actions.syncMyList.info':
    'Syncs all Series & Episode watch state data from Shoko to AniDB. THIS IS A ONE-WAY ACTION AND WILL OVERWRITE ALL ANIDB DATA!',
  'actions.addAllManualLinks.name': 'Add All Manual Links To MyList',
  'actions.addAllManualLinks.info':
    'Syncs Manually Linked Episodes to your MyList. File entries on AniDB will show up as Generic.',
  'actions.downloadMissingAniDbData.name': 'Download Missing AniDB Data',
  'actions.downloadMissingAniDbData.info':
    'Downloads XML data from AniDB forcefully. Use this only if the XML has been edited, deleted, or if Shoko has unexpectedly closed or crashed.',
  'actions.updateAniDbCalendar.name': 'Update AniDB Calendar',
  'actions.updateAniDbCalendar.info':
    'Updates the \'Upcoming Anime\' calendar in Shoko with the most recent information from AniDB.',
  'actions.updateAllAniDbInfo.name': 'Update All AniDB Info',
  'actions.updateAllAniDbInfo.info': 'Update all Series information with the latest data from AniDB.',
  'actions.getAniDbNotifications.name': 'Get AniDB Notifications',
  'actions.getAniDbNotifications.info': 'Fetch unread notifications and messages from AniDB',
  'actions.processMovedFiles.name': 'Process Moved Files',
  'actions.processMovedFiles.info':
    'Process file moved messages from AniDB. This will force an update on the affected files.',
  'actions.runImport.name': 'Run Import',
  'actions.runImport.info':
    'This checks for new files, hashes them etc, scans Drop Folders, checks and scans for community site links (tmdb, etc), and downloads missing images.',
  'actions.importNewFiles.name': 'Import New Files',
  'actions.importNewFiles.info': 'Queues a task to import only new files found in the managed folders.',
  'actions.avdumpMismatchedFiles.name': 'AVDump Mismatched Files',
  'actions.avdumpMismatchedFiles.info':
    'Scans the library, detects files without a hash match in AniDB, and runs AVDump on them.',
  'actions.updateAllMediaInfo.name': 'Update All Mediainfo',
  'actions.updateAllMediaInfo.info': 'Runs MediaInfo on every file in your collection to update their metadata.',
  'actions.updateSeriesStats.name': 'Update Series Stats',
  'actions.updateSeriesStats.info':
    'Updates all series in your collection, recalculating totals, remainders, and watched statuses of items.',
  'actions.updateMissingAniDbReleaseGroups.name': 'Update Missing AniDB Release Groups',
  'actions.updateMissingAniDbReleaseGroups.info':
    'Checks AniDB for updated data on files in your collection that lack a release group.',
  'actions.updateMissingAniDbFileInfo.name': 'Update Missing AniDB File Info',
  'actions.updateMissingAniDbFileInfo.info':
    'Updates AniDB files lacking file information, including those missing release groups and those with outdated internal data versions.',
  'actions.updateAllImages.name': 'Update All Images',
  'actions.updateAllImages.info': 'Updates and downloads all missing images from AniDB and TMDB.',
  'actions.validateAllImages.name': 'Validate All Images',
  'actions.validateAllImages.info': 'Identifies any invalid images and re-downloads them.',
  'actions.searchForTmdbMatches.name': 'Search for TMDB Matches',
  'actions.searchForTmdbMatches.info': 'Scan for TMDB matches for all unlinked AniDB anime.',
  'actions.updateAllTmdbMovies.name': 'Update All TMDB Movies',
  'actions.updateAllTmdbMovies.info': 'Updates all TMDB Movies in the local database.',
  'actions.updateAllTmdbShows.name': 'Update All TMDB Shows',
  'actions.updateAllTmdbShows.info': 'Updates all TMDB Shows in the local database.',
  'actions.deleteUnusedTmdbMovies.name': 'Delete Unused TMDB Movies',
  'actions.deleteUnusedTmdbMovies.info': 'Deletes all unused TMDB Movies that are not linked to any AniDB anime.',
  'actions.deleteUnusedTmdbShows.name': 'Delete Unused TMDB Shows',
  'actions.deleteUnusedTmdbShows.info': 'Deletes all unused TMDB Shows that are not linked to any AniDB anime.',
  'actions.downloadMissingTmdbPeople.name': 'Download Missing TMDB People',
  'actions.downloadMissingTmdbPeople.info': 'Downloads any TMDB People missing in the local database.',
  'actions.deleteAllTmdbMovieCollections.name': 'Delete All TMDB Movie Collections',
  'actions.deleteAllTmdbMovieCollections.info':
    'Deletes all TMDB Movie Collections stored in the local database, and removes any images associated with them.',
  'actions.deleteAllTmdbShowAlternateOrderings.name': 'Delete All TMDB Show Alternate Orderings',
  'actions.deleteAllTmdbShowAlternateOrderings.info':
    'Deletes all TMDB Show Alternate Orderings stored in the local database.',
  'actions.syncPlexWatchStatus.name': 'Sync Plex Watch Status',
  'actions.syncPlexWatchStatus.info': 'Synchronizes watch states with Plex.',
  'actions.forceUnlinkPlex.name': 'Force Unlink Plex',
  'actions.forceUnlinkPlex.info': 'Invalidates the Plex token forcefully.',
  'actions.removeMissingFiles.name': 'Remove Missing Files',
  'actions.removeMissingFiles.info': 'Deletes entries in Shoko and MyList for files that are no longer accessible.',
  'actions.removeMissingFilesKeepMyList.name': 'Remove Missing Files (Keep in MyList)',
  'actions.removeMissingFilesKeepMyList.info':
    'Deletes entries in Shoko, while retaining them in MyList, for files that are no longer accessible.',
  'actions.recreateAllGroups.name': 'Recreate All Groups',
  'actions.recreateAllGroups.info': 'Deletes all existing groups in Shoko and recreates them.',
  'actions.renameAllGroups.name': 'Rename All Groups',
  'actions.renameAllGroups.info':
    'Renames all default groups, excluding those with custom names, using the current language settings.',
} as const;

export type ActionsKey = keyof typeof enActions;

export default enActions;
