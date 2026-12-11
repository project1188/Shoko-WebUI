import type { ChangeEvent, SubmitEvent } from 'react';

import Input from '@/components/Input/Input';
import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';
import { useAniDBTestLoginMutation } from '@/core/react-query/settings/mutations';
import { setSaved as setFirstRunSaved, unsetSaved as unsetFirstRunSaved } from '@/core/slices/firstrun';
import { useDispatch } from '@/core/store';
import toast from '@/core/toast';
import useFirstRunSettingsContext from '@/hooks/useFirstRunSettingsContext';
import useNavigateVoid from '@/hooks/useNavigateVoid';

import Footer from './Footer';

const AniDBAccount = () => {
  const {
    newSettings,
    saveSettings,
    updateSetting,
  } = useFirstRunSettingsContext();

  const dispatch = useDispatch();
  const navigate = useNavigateVoid();

  const { isPending: isAnidbLoginPending, mutate: testAniDbLogin } = useAniDBTestLoginMutation();

  const { Password, Username } = newSettings.AniDb;

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { id, value } = event.target;
    updateSetting('AniDb', id, value);
    dispatch(unsetFirstRunSaved('anidb-account'));
  };

  const handleTest = (event?: SubmitEvent<HTMLFormElement>) => {
    if (event) event.preventDefault();
    testAniDbLogin({ Username, Password }, {
      onSuccess: () => {
        toast.success(translate('firstRun.anidbAccount.testSuccess'));
        saveSettings()
          .then(() => {
            dispatch(setFirstRunSaved('anidb-account'));
            navigate('../metadata-sources');
          })
          .catch(console.error);
      },
      onError: (error) => {
        console.error(error);
        toast.error(translate('firstRun.anidbAccount.testFailed'));
      },
    });
  };

  return (
    <>
      <title>{translate('firstRun.pageTitle', { step: translate('firstRun.step.anidbAccount') })}</title>
      <TransitionDiv className="flex max-w-152 flex-col justify-center gap-y-6">
        <div className="text-xl font-semibold">{translate('firstRun.anidbAccount.title')}</div>
        <div className="text-justify">{translate('firstRun.anidbAccount.description')}</div>
        <div className="text-justify">
          {translate('firstRun.anidbAccount.accountPrefix')}
          <a
            href="https://anidb.net/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-panel-text-primary hover:underline"
          >
            {' '}
            {translate('firstRun.anidbAccount.clickHere')}
            {' '}
          </a>
          {translate('firstRun.anidbAccount.accountMiddle')}
          <span className="font-semibold text-panel-text-important">
            {' '}
            {translate('firstRun.anidbAccount.alphanumeric')}
            {' '}
          </span>
          {translate('firstRun.anidbAccount.accountSuffix')}
        </div>
        <form className="flex flex-col" onSubmit={handleTest}>
          <Input
            id="Username"
            value={Username ?? ''}
            label={translate('firstRun.username')}
            type="text"
            placeholder={translate('firstRun.username')}
            onChange={handleInputChange}
          />
          <Input
            id="Password"
            value={Password ?? ''}
            label={translate('firstRun.password')}
            type="password"
            placeholder={translate('firstRun.password')}
            onChange={handleInputChange}
            className="mt-9"
          />
          <input type="submit" hidden />
        </form>
        <Footer
          nextDisabled={!Username || !Password}
          saveFunction={handleTest}
          isFetching={isAnidbLoginPending}
        />
      </TransitionDiv>
    </>
  );
};

export default AniDBAccount;
