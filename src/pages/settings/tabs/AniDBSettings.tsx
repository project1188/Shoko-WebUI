import Button from '@/components/Input/Button';
import InputSmall from '@/components/Input/InputSmall';
import AniDBSettingsControls from '@/components/Settings/AniDBSettings';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import { translate } from '@/core/i18n';
import { useAniDBTestLoginMutation } from '@/core/react-query/settings/mutations';
import toast from '@/core/toast';
import useSettingsContext from '@/hooks/useSettingsContext';

const AniDBSettings = () => {
  const { newSettings, updateSetting } = useSettingsContext();
  const { isPending: isAnidbLoginPending, mutate: testAniDbLogin } = useAniDBTestLoginMutation();

  const {
    AVDumpKey,
    HTTPServerUrl,
    Password,
    Username,
  } = newSettings.AniDb;

  const testLogin = () => {
    testAniDbLogin({ Username, Password }, {
      onSuccess: () => toast.success(translate('settings.anidb.loginSuccess')),
      onError: () => toast.error(translate('settings.anidb.loginFailed')),
    });
  };

  return (
    <>
      <SettingsHeader title={translate('settings.anidb.title')}>
        {translate('settings.anidb.description')}
      </SettingsHeader>

      <div className="border-b border-panel-border" />

      <div className="mt-0.5 flex flex-col gap-y-6">
        <div className="flex justify-between">
          <div className="items-center font-semibold">{translate('settings.anidb.loginOptions')}</div>
          <Button
            onClick={() => testLogin()}
            loading={isAnidbLoginPending}
            buttonType="primary"
            buttonSize="small"
          >
            {translate('settings.anidb.testLogin')}
          </Button>
        </div>
        <div className="flex flex-col gap-y-1">
          <div className="flex justify-between">
            {translate('settings.anidb.username')}
            <InputSmall
              id="Username"
              value={Username}
              type="text"
              onChange={event => updateSetting('AniDb', event.target.id, event.target.value)}
              className="w-36 px-3 py-1"
            />
          </div>
          <div className="flex justify-between">
            {translate('settings.anidb.password')}
            <InputSmall
              id="Password"
              value={Password}
              type="password"
              onChange={event => updateSetting('AniDb', event.target.id, event.target.value)}
              className="w-36 px-3 py-1"
            />
          </div>
          <div className="flex justify-between">
            {translate('settings.anidb.avdumpKey')}
            <InputSmall
              id="AVDumpKey"
              value={AVDumpKey ?? ''}
              type="password"
              onChange={event => updateSetting('AniDb', event.target.id, event.target.value)}
              className="w-36 px-3 py-1"
            />
          </div>
          <div className="flex justify-between">
            {translate('settings.anidb.httpServerUrl')}
            <InputSmall
              id="HTTPServerUrl"
              value={HTTPServerUrl}
              type="text"
              onChange={event => updateSetting('AniDb', event.target.id, event.target.value)}
              className="w-60 px-3 py-1"
            />
          </div>
        </div>
      </div>

      <div className="border-b border-panel-border" />

      <AniDBSettingsControls
        newSettings={newSettings}
        updateSetting={updateSetting}
      />
    </>
  );
};

export default AniDBSettings;
