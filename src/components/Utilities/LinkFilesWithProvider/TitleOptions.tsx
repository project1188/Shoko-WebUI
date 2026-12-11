import { countBy } from 'lodash';

import { translate } from '@/core/i18n';

import type { LinkStateType, ManualLinkType } from '@/core/types/utilities/link-files-with-providers';

const TitleOptions = ({ links, selectedCount }: { links: ManualLinkType[], selectedCount: number }) => {
  const countByStatus = countBy(links, link => link.state) as Record<LinkStateType, number>;
  const submittedCount = countByStatus.submitted ?? 0;
  const pendingCount = (countByStatus.submitting ?? 0) + (countByStatus.ready ?? 0);

  // Text that comes, goes or changes gets its own element: React throws on bare text that a page translator has replaced.
  return (
    <div className="flex text-lg font-semibold">
      {(submittedCount + pendingCount) > 0 && (
        <>
          <div className="text-panel-text-important">
            {submittedCount}
          </div>
          <span>&nbsp;/&nbsp;</span>
          <div className="text-panel-text-important">
            {submittedCount + pendingCount}
          </div>
          <span>&nbsp;{translate('linking.submitted')}&nbsp;|&nbsp;</span>
        </>
      )}
      <div className="text-panel-text-important">
        {links.length}
      </div>
      <span>&nbsp;{translate('common.fileUnit', { count: links.length })}</span>
      {selectedCount > 0 && (
        <>
          <span>&nbsp;|&nbsp;</span>
          <div className="text-panel-text-important">
            {selectedCount}
          </div>
          <span>&nbsp;{translate('common.selected')}</span>
        </>
      )}
    </div>
  );
};

export default TitleOptions;
