import type { SubmitEvent } from 'react';

import Input from '@/components/Input/Input';
import TransitionDiv from '@/components/TransitionDiv';
import { translate } from '@/core/i18n';
import { useSetDefaultUserMutation } from '@/core/react-query/init/mutations';
import { useDefaultUserQuery } from '@/core/react-query/init/queries';
import { setSaved as setFirstRunSaved, setUser as setUserState } from '@/core/slices/firstrun';
import { useDispatch, useSelector } from '@/core/store';
import toast from '@/core/toast';
import useNavigateVoid from '@/hooks/useNavigateVoid';
import useSyncedState from '@/hooks/useSyncedState';

import Footer from './Footer';

const DEFAULT_USER = { Username: 'Default', Password: '' };

const LocalAccount = () => {
  const dispatch = useDispatch();
  const navigate = useNavigateVoid();

  const { isPending: createUserPending, mutate: createUser } = useSetDefaultUserMutation();
  const defaultUserQuery = useDefaultUserQuery();
  const storedUser = useSelector(state => state.firstrun.user);
  // The account entered earlier wins: the server forgets it on a restart.
  const [user, setUser] = useSyncedState(storedUser.Username ? storedUser : defaultUserQuery.data ?? DEFAULT_USER);

  const handleSave = (event?: SubmitEvent) => {
    if (event) event.preventDefault();
    createUser(user, {
      onSuccess: () => {
        toast.success(translate('firstRun.localAccount.createSuccess'));
        dispatch(setUserState(user));
        dispatch(setFirstRunSaved('local-account'));
        navigate('../anidb-account');
      },
      onError: (error) => {
        console.error(error);
        toast.error(error.message);
      },
    });
  };

  return (
    <>
      <title>{translate('firstRun.pageTitle', { step: translate('firstRun.step.localAccount') })}</title>
      <TransitionDiv className="flex max-w-152 flex-col justify-center gap-y-6">
        <div className="text-xl font-semibold">{translate('firstRun.localAccount.title')}</div>
        <div className="text-justify">{translate('firstRun.localAccount.description')}</div>
        <form className="flex flex-col" onSubmit={handleSave}>
          <Input
            id="Username"
            value={user.Username}
            label={translate('firstRun.username')}
            type="text"
            placeholder={translate('firstRun.username')}
            onChange={event => setUser({ ...user, Username: event.target.value })}
          />
          <Input
            id="Password"
            value={user.Password}
            label={translate('firstRun.password')}
            type="password"
            placeholder={translate('firstRun.password')}
            onChange={event => setUser({ ...user, Password: event.target.value })}
            className="mt-9"
          />
          {/* TODO: Add functionality for setting avatar */}
          {/* <Input id="Avatar" value={user.Avatar} label="Avatar" type="text" placeholder="Avatar" onChange={e => dispatch(setUser({ Password: e.target.value }))} className="mt-6" /> */}
          {/* TODO: Display uploaded avatar */}
          <input type="submit" hidden />
        </form>
        <Footer
          nextDisabled={user.Username === ''}
          saveFunction={handleSave}
          isFetching={createUserPending}
        />
      </TransitionDiv>
    </>
  );
};

export default LocalAccount;
