import { Icon } from '@mdi/react';

import { translate } from '@/core/i18n';

type ExternalLinkMenuItemProps = {
  url: string;
  name: string;
  icon: string;
};

const ExternalLinkMenuItem = ({
  icon,
  name,
  url,
}: ExternalLinkMenuItemProps) => (
  <a
    href={url}
    target="_blank"
    rel="noreferrer noopener"
    aria-label={translate('common.openExternalLink', { name })}
    data-tooltip-id="tooltip"
    data-tooltip-content={name}
  >
    <Icon className="text-topnav-icon transition-colors hover:text-topnav-icon-primary" path={icon} size={1} />
  </a>
);

export default ExternalLinkMenuItem;
