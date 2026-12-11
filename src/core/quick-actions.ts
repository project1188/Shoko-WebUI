import { translate } from '@/core/i18n';

const quickActions = {
  'sync-votes': {
    name: translate('actions.syncVotes.name'),
    functionName: 'SyncVotes',
    info: translate('actions.syncVotes.info'),
  },
  'sync-mylist': {
    name: translate('actions.syncMyList.name'),
    functionName: 'SyncMyList',
    info: translate('actions.syncMyList.info'),
  },
  'add-all-manually-linked-files-to-mylist': {
    name: translate('actions.addAllManualLinks.name'),
    functionName: 'AddAllManualLinksToMyList',
    info: translate('actions.addAllManualLinks.info'),
  },
  'download-missing-anidb-data': {
    name: translate('actions.downloadMissingAniDbData.name'),
    functionName: 'DownloadMissingAniDBAnimeData',
    info: translate('actions.downloadMissingAniDbData.info'),
  },
  'update-anidb-calendar': {
    name: translate('actions.updateAniDbCalendar.name'),
    functionName: 'UpdateAnidbCalendar',
    info: translate('actions.updateAniDbCalendar.info'),
  },
  'update-all-anidb-info': {
    name: translate('actions.updateAllAniDbInfo.name'),
    functionName: 'UpdateAllAniDBInfo',
    info: translate('actions.updateAllAniDbInfo.info'),
  },
  'get-anidb-notifications': {
    name: translate('actions.getAniDbNotifications.name'),
    functionName: 'GetAniDBNotifications',
    info: translate('actions.getAniDbNotifications.info'),
  },
  'process-moved-files': {
    name: translate('actions.processMovedFiles.name'),
    functionName: 'RefreshAniDBMovedFiles',
    info: translate('actions.processMovedFiles.info'),
  },
  'run-import': {
    name: translate('actions.runImport.name'),
    functionName: 'RunImport',
    info: translate('actions.runImport.info'),
  },
  'import-new-files': {
    name: translate('actions.importNewFiles.name'),
    functionName: 'ImportNewFiles',
    info: translate('actions.importNewFiles.info'),
  },
  'avdump-mismatched-files': {
    name: translate('actions.avdumpMismatchedFiles.name'),
    functionName: 'AVDumpMismatchedFiles',
    info: translate('actions.avdumpMismatchedFiles.info'),
  },
  'update-all-mediainfo': {
    name: translate('actions.updateAllMediaInfo.name'),
    functionName: 'UpdateAllMediaInfo',
    info: translate('actions.updateAllMediaInfo.info'),
  },
  'update-series-stats': {
    name: translate('actions.updateSeriesStats.name'),
    functionName: 'UpdateSeriesStats',
    info: translate('actions.updateSeriesStats.info'),
  },
  'update-missing-anidb-file-release-groups': {
    name: translate('actions.updateMissingAniDbReleaseGroups.name'),
    functionName: 'UpdateMissingAniDBFileInfo?missingInfo=true&outOfDate=false',
    info: translate('actions.updateMissingAniDbReleaseGroups.info'),
  },
  'update-missing-anidb-file-info': {
    name: translate('actions.updateMissingAniDbFileInfo.name'),
    functionName: 'UpdateMissingAniDBFileInfo?missingInfo=true&outOfDate=true',
    info: translate('actions.updateMissingAniDbFileInfo.info'),
  },
  'update-all-images': {
    name: translate('actions.updateAllImages.name'),
    functionName: 'UpdateAllImages',
    info: translate('actions.updateAllImages.info'),
  },
  'validate-all-images': {
    name: translate('actions.validateAllImages.name'),
    functionName: 'ValidateAllImages',
    info: translate('actions.validateAllImages.info'),
  },
  'search-for-tmdb-matches': {
    name: translate('actions.searchForTmdbMatches.name'),
    functionName: 'SearchForTmdbMatches',
    info: translate('actions.searchForTmdbMatches.info'),
  },
  'update-all-tmdb-movies': {
    name: translate('actions.updateAllTmdbMovies.name'),
    functionName: 'UpdateAllTmdbMovies',
    info: translate('actions.updateAllTmdbMovies.info'),
  },
  'update-all-tmdb-shows': {
    name: translate('actions.updateAllTmdbShows.name'),
    functionName: 'UpdateAllTmdbShows',
    info: translate('actions.updateAllTmdbShows.info'),
  },
  'delete-unused-tmdb-movies': {
    name: translate('actions.deleteUnusedTmdbMovies.name'),
    functionName: 'PurgeAllUnusedTmdbMovies',
    info: translate('actions.deleteUnusedTmdbMovies.info'),
  },
  'delete-unused-tmdb-shows': {
    name: translate('actions.deleteUnusedTmdbShows.name'),
    functionName: 'PurgeAllUnusedTmdbShows',
    info: translate('actions.deleteUnusedTmdbShows.info'),
  },
  'download-missing-tmdb-people': {
    name: translate('actions.downloadMissingTmdbPeople.name'),
    functionName: 'DownloadMissingTmdbPeople',
    info: translate('actions.downloadMissingTmdbPeople.info'),
  },
  'purge-tmdb-movie-collections': {
    name: translate('actions.deleteAllTmdbMovieCollections.name'),
    functionName: 'PurgeAllTmdbMovieCollections',
    info: translate('actions.deleteAllTmdbMovieCollections.info'),
  },
  'purge-tmdb-show-alternate-orderings': {
    name: translate('actions.deleteAllTmdbShowAlternateOrderings.name'),
    functionName: 'PurgeAllTmdbShowAlternateOrderings',
    info: translate('actions.deleteAllTmdbShowAlternateOrderings.info'),
  },
  'plex-sync-all': {
    name: translate('actions.syncPlexWatchStatus.name'),
    functionName: 'PlexSyncAll',
    info: translate('actions.syncPlexWatchStatus.info'),
  },
  'plex-force-unlink': {
    name: translate('actions.forceUnlinkPlex.name'),
    functionName: '',
    info: translate('actions.forceUnlinkPlex.info'),
  },
  'remove-missing-files-mylist': {
    name: translate('actions.removeMissingFiles.name'),
    functionName: 'RemoveMissingFiles/true',
    info: translate('actions.removeMissingFiles.info'),
  },
  'remove-missing-files': {
    name: translate('actions.removeMissingFilesKeepMyList.name'),
    functionName: 'RemoveMissingFiles/false',
    info: translate('actions.removeMissingFilesKeepMyList.info'),
  },
  'recreate-all-groups': {
    name: translate('actions.recreateAllGroups.name'),
    functionName: 'RecreateAllGroups',
    info: translate('actions.recreateAllGroups.info'),
  },
  'rename-all-groups': {
    name: translate('actions.renameAllGroups.name'),
    functionName: 'RenameAllGroups',
    info: translate('actions.renameAllGroups.info'),
  },
} as Record<string, {
  name: string;
  functionName: string;
  info: string;
}>;

export default quickActions;
