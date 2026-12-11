import { translate } from '@/core/i18n';
import { isUserEdited } from '@/core/utilities/releaseInfoHelpers';

import type { ManualLinkType } from '@/core/types/utilities/link-files-with-providers';

type Props = {
  link: ManualLinkType;
};

const linkStateAttributes = {
  init: {
    className: 'text-panel-text-warning',
    text: translate('linking.state.waiting'),
  },
  searching: {
    className: 'text-panel-text-primary',
    text: translate('linking.state.searching'),
  },
  ready: {
    className: 'text-panel-text-important',
    text: translate('linking.state.ready'),
  },
  submitting: {
    className: 'text-panel-text-primary',
    text: translate('linking.state.submitting'),
  },
  submitted: {
    className: 'text-panel-text-important',
    text: translate('linking.state.completed'),
  },
  fetching: {
    className: 'text-panel-text-primary',
    text: translate('linking.state.fetching'),
  },
} as const;

const ProviderName = ({ link }: Props) => {
  const name = link.release.ProviderName;
  const editedByUser = isUserEdited(name);
  const providerName = name !== 'User' && link.state !== 'searching'
    ? name
      .replace(/^User\+/, '')
      .replace(/\+User$/, '')
      .replaceAll('+', ' & ')
    : '';

  return (
    <div className="line-clamp-1">
      <span className={linkStateAttributes[link.state]?.className ?? 'text-panel-text-warning'}>
        {linkStateAttributes[link.state]?.text ?? ''}
      </span>
      {providerName && (
        <>
          &nbsp;-&nbsp;
          <span className="text-sm font-semibold">
            {providerName}
            {editedByUser && (
              <>
                &nbsp;
                <span className="opacity-65">({translate('linking.editedByUser')})</span>
              </>
            )}
          </span>
        </>
      )}
    </div>
  );
};

export default ProviderName;
