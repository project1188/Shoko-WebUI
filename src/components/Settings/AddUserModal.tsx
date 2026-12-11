import { useState } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import { useToggle } from 'usehooks-ts';

import Button from '@/components/Input/Button';
import Checkbox from '@/components/Input/Checkbox';
import Input from '@/components/Input/Input';
import ModalPanel from '@/components/Panels/ModalPanel';
import Events from '@/core/events';
import { translate } from '@/core/i18n';
import { useAddUserMutation, useChangePasswordMutation } from '@/core/react-query/user/mutations';
import { useCurrentUserQuery } from '@/core/react-query/user/queries';
import { useDispatch } from '@/core/store';
import toast from '@/core/toast';

export type AddUserModalProps = {
  show: boolean;
  userId: number | null;
  onClose: () => void;
};

const AddUserModal = (props: AddUserModalProps) => {
  const { onClose, show, userId } = props;
  const dispatch = useDispatch();
  const currentUserQuery = useCurrentUserQuery();
  const { mutate: addUser, status: addStatus } = useAddUserMutation();
  const { mutate: updatePassword, status: updateStatus } = useChangePasswordMutation();

  const [username, setUsername] = useState('');
  const [password1, setPassword1] = useState('');
  const [password2, setPassword2] = useState('');
  const [logoutOthers, toggleLogoutOthers, setLogoutOthers] = useToggle(false);
  const isLoading = addStatus === 'pending' || updateStatus === 'pending';
  const isExisting = userId != null && userId > 0;
  const canSave = (isExisting || username.length > 0) && password1 === password2;

  const handleClose = () => {
    if (isLoading) return;
    onClose();
  };

  const handleUsernameInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUsername(event.target.value);
  };

  const handlePasswordInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.id === 'confirm-password') setPassword2(event.target.value);
    else setPassword1(event.target.value);
  };

  const handleSave = () => {
    if (isLoading || !canSave) return;
    if (isExisting) {
      updatePassword({ userId, Password: password1, RevokeAPIKeys: logoutOthers }, {
        onSuccess() {
          if (currentUserQuery.data?.ID === userId && logoutOthers) {
            toast.success(translate('plugins.users.passwordChanged'), translate('plugins.users.logoutSoon'), {
              autoClose: 5000,
            });
            setTimeout(() => {
              dispatch({ type: Events.AUTH_LOGOUT });
            }, 6000);
          } else toast.success(translate('plugins.users.passwordChanged'));
          onClose();
        },
        onError(error) {
          toast.error(translate('plugins.users.passwordChangeFailed'));
          console.error(error);
        },
      });
    } else {
      addUser({ Username: username, Password: password1 }, {
        onSuccess() {
          toast.success(translate('plugins.users.added'));
          onClose();
        },
        onError(error) {
          toast.error(translate('plugins.users.addFailed'));
          console.error(error);
        },
      });
    }
  };

  const handleKeyUp = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') handleSave();
  };

  return (
    <ModalPanel
      show={show}
      onRequestClose={handleClose}
      onAfterOpen={() => {
        setUsername('');
        setPassword1('');
        setPassword2('');
        setLogoutOthers(false);
      }}
      size="sm"
      header={isExisting ? translate('plugins.users.changePassword') : translate('plugins.users.add')}
    >
      <div className="flex flex-col gap-y-3">
        {!isExisting && (
          <Input
            id="username"
            value={username}
            label={translate('plugins.users.username')}
            type="text"
            autoFocus={!isExisting}
            placeholder={translate('plugins.users.username')}
            onChange={handleUsernameInputChange}
            onKeyUp={handleKeyUp}
            className="w-full"
          />
        )}
        <Input
          id="password"
          value={password1}
          label={translate('plugins.users.password')}
          type="password"
          autoFocus={isExisting}
          placeholder={translate('plugins.users.password')}
          onChange={handlePasswordInputChange}
          onKeyUp={handleKeyUp}
          className="w-full"
        />
        <Input
          id="confirm-password"
          value={password2}
          label={translate('plugins.users.confirmPassword')}
          type="password"
          placeholder={translate('plugins.users.confirmPassword')}
          onChange={handlePasswordInputChange}
          onKeyUp={handleKeyUp}
          className="w-full"
        />
        {isExisting && (
          <div className="h-8">
            <Checkbox
              justify
              label={translate('plugins.users.logoutAllSessions')}
              id="logout-all"
              isChecked={logoutOthers}
              onChange={toggleLogoutOthers}
              className="justify-between"
            />
          </div>
        )}
      </div>
      <div className="flex justify-end gap-x-3 font-semibold">
        <Button onClick={onClose} buttonType="secondary" className="px-6 py-2" disabled={isLoading}>
          {translate('common.cancel')}
        </Button>
        <Button onClick={handleSave} buttonType="primary" className="px-6 py-2" loading={isLoading} disabled={!canSave}>
          {isExisting ? translate('common.save') : translate('common.add')}
        </Button>
      </div>
    </ModalPanel>
  );
};

export default AddUserModal;
