import { useState } from 'react';
import { mdiInformationOutline, mdiOpenInNew } from '@mdi/js';
import Icon from '@mdi/react';

import ModalPanel from '@/components/Panels/ModalPanel';
import { getLanguage, translate } from '@/core/i18n';
import { dayjs } from '@/core/util';
import useDocsUrl from '@/hooks/useDocsUrl';

import type { AniDBBanItemType } from '@/core/signalr/types';

type Props = {
  type: 'HTTP' | 'UDP';
  banStatus: AniDBBanItemType;
};

const AniDBBanDetectionItem = ({ banStatus, type }: Props) => {
  const [showModal, setModalOpen] = useState(false);

  const banType = type === 'HTTP' ? 'HTTPBan' : 'UDPBan';
  const docsUrl = useDocsUrl();

  if (banStatus.UpdateType !== banType || !banStatus.Value) {
    return null;
  }

  const expiryTime = dayjs(banStatus.UpdateTime).add(banStatus.PauseTimeSecs, 's');
  const isChinese = getLanguage() === 'zh-CN';
  const dateFormat = isChinese ? 'M月D日' : 'MMMM DD';
  const timeFormat = isChinese ? 'HH:mm' : 'h:mm A';

  return (
    <>
      <div className="flex cursor-pointer items-center gap-x-2.5 font-semibold" onClick={() => setModalOpen(true)}>
        <Icon path={mdiInformationOutline} size={1} className="text-topnav-icon-warning" />
        {translate('shell.anidbBan.detected', { type })}
      </div>
      <ModalPanel
        show={showModal}
        onRequestClose={() => setModalOpen(false)}
        size="sm"
        header={translate('shell.anidbBan.modalHeader', { type })}
      >
        <div className="flex flex-col gap-y-6">
          <p>
            {translate('shell.anidbBan.body.prefix')}
            <span className="font-bold text-panel-text-important">{translate('shell.anidbBan.body.banned')}</span>
            {translate('shell.anidbBan.body.suffix')}
          </p>
          <p>
            {translate('shell.anidbBan.checkOn')}
            <br />
            <span className="font-bold text-panel-text-important">{expiryTime.format(dateFormat)}</span>
            &nbsp;{translate('shell.anidbBan.at')}&nbsp;
            <span className="font-bold text-panel-text-important">{expiryTime.format(timeFormat)}</span>
          </p>
          <p>{translate('shell.anidbBan.learnMore')}</p>
          <a
            href={`${docsUrl}/faq`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-x-2 font-bold text-panel-text-primary"
          >
            {translate('shell.anidbBan.docsLink')}
            <Icon path={mdiOpenInNew} size={1} />
          </a>
        </div>
      </ModalPanel>
    </>
  );
};

export default AniDBBanDetectionItem;
