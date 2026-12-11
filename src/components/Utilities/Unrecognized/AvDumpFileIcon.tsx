import { useMemo } from 'react';
import type { MouseEvent } from 'react';
import {
  mdiDumpTruck,
  mdiFileDocumentAlertOutline,
  mdiFileDocumentArrowRightOutline,
  mdiFileDocumentCheckOutline,
  mdiFileDocumentOutline,
  mdiFileDocumentRefreshOutline,
  mdiLoading,
} from '@mdi/js';
import Icon from '@mdi/react';
import cx from 'classnames';

import Button from '@/components/Input/Button';
import { translate } from '@/core/i18n';
import { useAvdumpFilesMutation } from '@/core/react-query/avdump/mutations';
import { useSelector } from '@/core/store';
import toast from '@/core/toast';
import { copyToClipboard, processError } from '@/core/util';
import { Crc32Regex } from '@/core/utilities/auto-match-regexes';
import getEd2kLink from '@/core/utilities/getEd2kLink';
import getFileHash from '@/core/utilities/getFileHash';

import type { FileType } from '@/core/types/api/file';
import type { AxiosError } from 'axios';

const AVDumpFileIcon = ({ file, truck = false }: { file: FileType, truck?: boolean }) => {
  const avdumpList = useSelector(state => state.utilities.avdump);
  const { mutateAsync: avdumpFiles } = useAvdumpFilesMutation();
  const fileId = file.ID;
  const dumpSession = avdumpList.sessions[avdumpList.sessionMap[fileId]];

  const ed2kHashLink = getEd2kLink(file);

  const { color, path, state, title } = useMemo(() => {
    if (dumpSession?.status === 'Running') {
      return {
        path: mdiLoading,
        color: 'text-panel-text-primary',
        title: translate('unrecognized.avdump.dumpingNow'),
        state: 'running',
      } as const;
    }

    if (dumpSession?.status === 'Failed') {
      return {
        path: mdiFileDocumentAlertOutline,
        color: 'text-panel-icon-danger',
        title: translate('unrecognized.avdump.dumpFailed'),
        state: 'failed',
      } as const;
    }

    if (dumpSession?.status === 'Success') {
      return {
        path: mdiFileDocumentArrowRightOutline,
        color: 'text-panel-icon-important',
        title: translate('unrecognized.avdump.dumpedSuccessfully'),
        state: 'success',
      } as const;
    }

    if (file.AVDump.Status === 'Queued') {
      return {
        path: mdiFileDocumentRefreshOutline,
        color: 'text-panel-icon-action',
        title: translate('unrecognized.avdump.queued'),
        state: 'queued',
      } as const;
    }

    if (file.AVDump.LastDumpedAt) {
      return {
        path: mdiFileDocumentArrowRightOutline,
        color: 'text-panel-icon-important',
        title: translate('unrecognized.avdump.previouslyDumped'),
        state: 'success',
      } as const;
    }

    if (truck) {
      return {
        path: mdiDumpTruck,
        color: 'text-panel-icon-action',
        title: translate('unrecognized.avdump.clickToDump'),
        state: 'idle',
      } as const;
    }

    const relativePath = file.Locations?.[0]?.RelativePath;
    const crc32Result = relativePath && Crc32Regex.exec(relativePath)?.[1]?.toUpperCase();

    if (crc32Result) {
      return crc32Result === getFileHash(file, 'CRC32')
        ? {
          path: mdiFileDocumentCheckOutline,
          color: 'text-panel-text-primary',
          title: translate('unrecognized.avdump.crc32Match'),
          state: 'info',
        } as const
        : {
          path: mdiFileDocumentAlertOutline,
          color: 'text-panel-text-warning',
          title: translate('unrecognized.avdump.crc32Mismatch'),
          state: 'info',
        } as const;
    }

    return {
      path: mdiFileDocumentOutline,
      color: 'text-panel-text',
      state: 'info',
    } as const;
  }, [file, dumpSession, truck]);

  const handleDump = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (state === 'idle' || state === 'failed') {
      avdumpFiles({ FileIDs: [fileId], Priority: true })
        .catch((error: AxiosError) => toast.error(translate('unrecognized.avdump.failed'), processError(error)));
    }
  };

  const handleCopy = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    copyToClipboard(ed2kHashLink, translate('unrecognized.ed2kHash')).catch(console.error);
  };

  return (
    <div className="ml-4 flex">
      {state === 'success'
        ? (
          <Button
            onClick={handleCopy}
            className={color}
            tooltip={title}
          >
            <Icon path={path} spin={path === mdiLoading} size={1} />
          </Button>
        )
        : (
          <Button
            onClick={handleDump}
            className={cx(
              (state !== 'idle' && state !== 'failed' && state !== 'info') && 'pointer-events-none cursor-default',
            )}
            tooltip={title}
          >
            <Icon path={path} spin={path === mdiLoading} size={1} className={color} />
          </Button>
        )}
    </div>
  );
};

export default AVDumpFileIcon;
