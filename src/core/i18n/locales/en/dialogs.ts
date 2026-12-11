const enDialogs = {
  'dialogs.browseFolder.title': 'Select Managed Folder',
  'dialogs.deleteFiles.confirm':
    'Please confirm you would like to delete the following files. This is a destructive process and cannot be undone.',
  'dialogs.deleteFiles.confirmButton': 'Delete Files',
  'dialogs.deleteFiles.filesLabel': {
    one: 'File',
    other: 'Files',
  },
  'dialogs.deleteFiles.missingPath': '<missing file path for {{id}}>',
  'dialogs.deleteFiles.removeHint':
    'If you\'ve added a file by mistake, click the icon to the right of the filename to remove it.',
  'dialogs.deleteFiles.title': 'Delete Confirmation',
  'dialogs.hashTypes.enabledAlgorithms': 'Enabled Algorithms',
  'dialogs.hashTypes.title': '{{name}} - Hash Types',
  'dialogs.languages.title': '{{type}} Languages',
  'dialogs.languages.type.description': 'Description',
  'dialogs.languages.type.episode': 'Episode',
  'dialogs.languages.type.image': 'Image',
  'dialogs.languages.type.series': 'Series',
  'dialogs.metadataExport.automaticHint':
    'Automatic links are links made by Shoko that have not been verified by a user.',
  'dialogs.metadataExport.automaticLinks': 'Automatic Links',
  'dialogs.metadataExport.automaticOnly': 'Automatic Only',
  'dialogs.metadataExport.descriptionPrefix': 'Download your AniDB to ',
  'dialogs.metadataExport.descriptionSuffix':
    ' links as a CSV file. The file can be imported again later, or into another Shoko Server.',
  'dialogs.metadataExport.episodeMapping': 'Episode Mapping',
  'dialogs.metadataExport.episodeMappingHint':
    'Filters series and episode links by whether they are mapped to an episode. Movie links are not affected.',
  'dialogs.metadataExport.filter.anidbAnimeId': 'AniDB Anime ID',
  'dialogs.metadataExport.filter.anidbEpisodeId': 'AniDB Episode ID',
  'dialogs.metadataExport.filter.episodeId': 'Episode ID',
  'dialogs.metadataExport.filter.movieId': 'Movie ID',
  'dialogs.metadataExport.filter.seriesId': 'Series ID',
  'dialogs.metadataExport.filtersHint':
    'Only export links matching all of the given IDs. Each ID only filters the sections that contain it.',
  'dialogs.metadataExport.includeAll': 'Include All',
  'dialogs.metadataExport.includeComments': 'Include Comments',
  'dialogs.metadataExport.includeCommentsHint':
    'Adds the titles above each link to make the file easier to read. Comments are ignored when importing.',
  'dialogs.metadataExport.mappedOnly': 'Mapped Only',
  'dialogs.metadataExport.section.episode': 'Episode Links',
  'dialogs.metadataExport.section.movie': 'Movie Links',
  'dialogs.metadataExport.section.series': 'Series Links',
  'dialogs.metadataExport.sections': 'Sections',
  'dialogs.metadataExport.sectionsRequired': 'Select at least one section to export.',
  'dialogs.metadataExport.title': 'Export {{source}} Cross-References',
  'dialogs.metadataExport.unmappedOnly': 'Unmapped Only',
  'dialogs.metadataExport.verifiedOnly': 'User Verified Only',
  'dialogs.metadataImport.addMissingMovies.description':
    'Queue the {{source}} movies the file links that are not downloaded yet.',
  'dialogs.metadataImport.addMissingMovies.label': 'Add Missing Movies',
  'dialogs.metadataImport.addMissingSeries.description':
    'Queue the {{source}} series the file links that are not downloaded yet.',
  'dialogs.metadataImport.addMissingSeries.label': 'Add Missing Series',
  'dialogs.metadataImport.browse': 'Browse',
  'dialogs.metadataImport.changeFile': 'Change File',
  'dialogs.metadataImport.descriptionPrefix': 'Add AniDB to ',
  'dialogs.metadataImport.descriptionSuffix':
    ' links from a CSV file exported by Shoko. Links you have verified are never downgraded to automatic links.',
  'dialogs.metadataImport.dropHint': 'Drag & drop a CSV file here',
  'dialogs.metadataImport.onlyCsv': 'Only CSV files are supported.',
  'dialogs.metadataImport.removeExisting.description':
    'Remove existing movie and episode links for any AniDB episode in the file that are not part of the file.',
  'dialogs.metadataImport.removeExisting.label': 'Remove Existing',
  'dialogs.metadataImport.title': 'Import {{source}} Cross-References',
  'dialogs.releaseManagement.title': 'Release Management Settings',
  'dialogs.textSources.title': '{{type}} Sources',
} as const;

export type DialogsKey = keyof typeof enDialogs;

export default enDialogs;
