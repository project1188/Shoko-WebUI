import { useState } from 'react';
import { mdiClose, mdiEyeOffOutline, mdiEyeOutline, mdiUndo } from '@mdi/js';
import { useToggle } from 'usehooks-ts';

import Input from '@/components/Input/Input';
import { translate } from '@/core/i18n';

import type { EndIcon } from '@/components/Input/Input';

type Props = {
  id: string;
  label: string;
  value: unknown;
  onChange: (value: string) => void;
};

/**
 * How the server sends a stored secret: `***SECRET-UNCHANGED***`, or with a fingerprint folded in. Sent back as it
 * came, it keeps the stored secret.
 */
const MASKED_PATTERN = /^\*\*\*SECRET-UNCHANGED(?::[^*]*)?\*\*\*$/;

const isMaskedSecret = (value: unknown): value is string => typeof value === 'string' && MASKED_PATTERN.test(value);

/**
 * A secret. A stored one is never shown: the input stays empty until the user types a new one. Left alone, the masked
 * value goes back as it came, so the server keeps the secret; cleared, an empty string goes back, which clears it.
 */
const PasswordField = ({ id, label, onChange, value }: Props) => {
  const isUnchanged = isMaskedSecret(value);

  // The masked value of the stored secret, to send back when the user undoes their change.
  const [storedMask, setStoredMask] = useState(isUnchanged ? value : null);
  if (isUnchanged && value !== storedMask) setStoredMask(value);

  const [showPassword, toggleShowPassword] = useToggle(false);

  const typedValue = isUnchanged || typeof value !== 'string' ? '' : value;
  const hasTyped = typedValue !== '';

  let placeholder = '';
  if (isUnchanged) placeholder = translate('generic.passwordField.unchanged');
  else if (storedMask && !hasTyped) placeholder = translate('generic.passwordField.cleared');

  const endIcons: EndIcon[] = [];
  if (hasTyped) {
    endIcons.push({
      icon: showPassword ? mdiEyeOffOutline : mdiEyeOutline,
      onClick: toggleShowPassword,
      tooltip: showPassword ? translate('common.hide') : translate('common.show'),
    });
  }
  if (isUnchanged) {
    endIcons.push({
      icon: mdiClose,
      onClick: () => onChange(''),
      tooltip: translate('generic.passwordField.clearStored'),
    });
  } else if (storedMask) {
    endIcons.push({
      icon: mdiUndo,
      onClick: () => onChange(storedMask),
      tooltip: translate('generic.passwordField.keepStored'),
    });
  }

  return (
    <Input
      id={id}
      label={label}
      type={showPassword && hasTyped ? 'text' : 'password'}
      value={typedValue}
      placeholder={placeholder}
      onChange={event => onChange(event.target.value)}
      endIcons={endIcons}
    />
  );
};

export default PasswordField;
