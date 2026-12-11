import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { mdiClipboardTextOutline } from '@mdi/js';
import cx from 'classnames';
import { map } from 'lodash';

import Button from '@/components/Input/Button';
import Input from '@/components/Input/Input';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';
import { useCreateApiToken, useDeleteApiToken } from '@/core/react-query/auth/mutations';
import { useApiKeyQuery } from '@/core/react-query/auth/queries';
import toast from '@/core/toast';
import { copyToClipboard } from '@/core/util';

import type { AuthToken } from '@/core/types/api/authToken';

const UserApiTokens = ({ token }: { token: AuthToken }) => {
  const { isPending, mutate: deleteToken } = useDeleteApiToken();

  const onDeleteClick = () => {
    deleteToken(token.Device, {
      onSuccess: () => {
        toast.success(
          translate('plugins.apiKeys.deleted'),
          translate('plugins.apiKeys.deletedMessage', { name: token.Device }),
          {
            autoClose: 3000,
          },
        );
      },
    });
  };

  return (
    <div className="flex flex-row items-center justify-between">
      <div className="flex w-[90%] flex-col">
        {token.Device}
      </div>
      <Button buttonType="danger" buttonSize="small" onClick={onDeleteClick} loading={isPending}>
        {translate('common.delete')}
      </Button>
    </div>
  );
};

const ApiKeys = () => {
  const [deviceName, setDeviceName] = useState('');

  const onDeviceNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDeviceName(event.target.value);
  };

  const {
    data: createdToken,
    isPending: isTokenGenerating,
    isSuccess: isTokenGenerated,
    mutate: createApiToken,
  } = useCreateApiToken();

  const handleCopyToClipboard = () => {
    if (!isTokenGenerated) return;
    copyToClipboard(createdToken)
      .then(
        () =>
          toast.success(
            translate('common.copiedToClipboard', { name: translate('plugins.apiKeys.name') }),
            undefined,
            {
              autoClose: 3000,
              toastId: 'api-copied',
            },
          ),
      )
      .catch((error) => {
        console.error(error);
        toast.error(translate('common.copyFailed', { name: translate('plugins.apiKeys.name') }));
      });
  };

  const handleTokenGeneration = () => {
    createApiToken(deviceName, {
      onSuccess: () => {
        toast.success(translate('plugins.apiKeys.generated'), undefined, {
          autoClose: 3000,
          toastId: 'api-generated',
        });
        toast.warning(
          translate('plugins.apiKeys.copyWarningTitle'),
          translate('plugins.apiKeys.copyWarningMessage'),
          {
            autoClose: false,
            toastId: 'copy-api-key',
          },
        );
      },
    });
  };

  const { data: tokens } = useApiKeyQuery();

  useEffect(() => () => {
    toast.dismiss('copy-api-key');
    toast.dismiss('api-generated');
    toast.dismiss('api-copied');
  }, []);

  return (
    <>
      <SettingsHeader title={translate('plugins.apiKeys.title')}>
        {translate('plugins.apiKeys.description')}
      </SettingsHeader>

      <div className="border-b border-panel-border" />

      <div className="flex flex-col gap-y-6">
        <div className="flex items-center font-semibold">{translate('plugins.apiKeys.generate')}</div>
        <div className="flex flex-row justify-between gap-x-2">
          <Input
            id="key-input"
            endIcons={createdToken
              ? [{
                icon: mdiClipboardTextOutline,
                className: 'text-panel-text-primary',
                onClick: handleCopyToClipboard,
              }]
              : undefined}
            className={cx(!isTokenGenerated ? 'w-full xl:w-[65%]' : 'w-full')}
            disabled={!!createdToken}
            onChange={onDeviceNameChange}
            type="text"
            value={createdToken ?? deviceName}
            placeholder={translate('plugins.apiKeys.namePlaceholder')}
          />
          <Button
            buttonType="primary"
            buttonSize="normal"
            className={cx(isTokenGenerated && 'hidden')}
            onClick={handleTokenGeneration}
            disabled={!deviceName || isTokenGenerating}
            loading={isTokenGenerating}
          >
            {translate('plugins.apiKeys.generateButton')}
          </Button>
        </div>
      </div>

      <div className="border-b border-panel-border" />

      <div className="flex flex-col gap-y-6">
        <div className="flex items-center font-semibold">{translate('plugins.apiKeys.issued')}</div>
        <div className="flex flex-col gap-y-1">
          {map(tokens, token => <UserApiTokens key={token.Device} token={token} />)}
        </div>
      </div>
    </>
  );
};

export default ApiKeys;
