import { countBy } from 'lodash';

import { translate } from '@/core/i18n';

import type { LinkStateType, ManualLinkType } from '@/core/types/utilities/link-files-with-providers';

const TitleOptions = ({ links, selectedCount }: { links: ManualLinkType[], selectedCount: number }) => {
  const countByStatus = countBy(links, link => link.state) as Record<LinkStateType, number>;
  const submittedCount = countByStatus.submitted ?? 0;
  const pendingCount = (countByStatus.submitting ?? 0) + (countByStatus.ready ?? 0);

  return (
    <div className="flex text-lg font-semibold">
      {(submittedCount + pendingCount) > 0 && (
        <>
          <div className="text-panel-text-important">
            {submittedCount}
          </div>
          &nbsp;/&nbsp;
          <div className="text-panel-text-important">
            {submittedCount + pendingCount}
          </div>
          &nbsp;{translate('linking.submitted')}&nbsp;|&nbsp;
        </>
      )}
      <div className="text-panel-text-important">
        {links.length}
      </div>
      &nbsp;
      {translate(links.length === 1 ? 'common.file' : 'common.files')}
      {selectedCount > 0 && (
        <>
          &nbsp;|&nbsp;
          <div className="text-panel-text-important">
            {selectedCount}
          </div>
          &nbsp;{translate('common.selected')}
        </>
      )}
    </div>
  );
};

export default TitleOptions;
