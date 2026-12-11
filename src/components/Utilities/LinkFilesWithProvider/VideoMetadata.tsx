import { formatFolderPath } from '@/components/Utilities/constants';
import { translate } from '@/core/i18n';
import { extractFileNameFromPath } from '@/core/util';
import useManagedFolderName from '@/hooks/useManagedFolderName';

import type { ReleaseSourceValues } from '@/core/types/api/file';
import type { ManualLinkType } from '@/core/types/utilities/link-files-with-providers';

const parseReleaseSource = (releaseSource: ReleaseSourceValues) => {
  switch (releaseSource) {
    case 'BluRay':
      return 'Blu-Ray';
    default:
      return releaseSource;
  }
};

const VideoMetadata = ({ link }: { link: ManualLinkType }) => {
  const { file } = link;
  const path = file.Locations[0]?.RelativePath ?? '';
  const { fileName, relativePath } = extractFileNameFromPath(path);
  const folderName = useManagedFolderName(file.Locations[0]?.ManagedFolderID);

  return (
    <div className="flex flex-col gap-2 border-y border-panel-border text-sm">
      <div className="flex items-center pt-2">
        <div
          className="flex flex-col"
          data-tooltip-id="tooltip"
          data-tooltip-content={path}
          data-tooltip-delay-show={500}
        >
          <span className="line-clamp-1 text-sm font-semibold opacity-65">
            {formatFolderPath(folderName, relativePath)}
          </span>
          <span className="line-clamp-1">
            {fileName}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-y-1 overflow-auto border-t border-panel-border py-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <div className="font-semibold">
          {translate('common.group')}:&nbsp;
          {link.release.Group
            ? `${link.release.Group.Name} (${link.release.Group.Source})`
            : translate('common.unknown')}
        </div>

        <div>
          {translate('common.version')}:&nbsp;
          {link.release.Version}
        </div>

        <div>
          {translate('linking.metadata.chaptered')}:&nbsp;
          {link.release.IsChaptered == null && translate('common.notAvailable')}
          {link.release.IsChaptered === true && translate('common.yes')}
          {link.release.IsChaptered === false && translate('common.no')}
        </div>

        <div>
          {translate('linking.metadata.creditless')}:&nbsp;
          {link.release.IsCreditless == null && translate('common.notAvailable')}
          {link.release.IsCreditless === true && translate('common.yes')}
          {link.release.IsCreditless === false && translate('common.no')}
        </div>

        <div>
          {translate('linking.metadata.censored')}:&nbsp;
          {link.release.IsCensored == null && translate('common.notAvailable')}
          {link.release.IsCensored === true && translate('common.yes')}
          {link.release.IsCensored === false && translate('common.no')}
        </div>

        <div>
          {translate('linking.metadata.corrupted')}:&nbsp;
          {link.release.IsCorrupted ? translate('common.yes') : translate('common.no')}
        </div>

        <div>
          {translate('linking.metadata.deprecated')}:&nbsp;
          {link.release.IsDeprecated ? translate('common.yes') : translate('common.no')}
        </div>

        <div>
          {translate('common.source')}:&nbsp;
          {parseReleaseSource(link.release.Source)}
        </div>

        <div>
          {translate('linking.metadata.releasedOn')}:&nbsp;
          {link.release.Released}
        </div>

        <div>
          {translate('linking.metadata.comment')}:&nbsp;
          {link.release.Comment ?? '-'}
        </div>
      </div>
    </div>
  );
};

export default VideoMetadata;
