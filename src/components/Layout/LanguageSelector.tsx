import type { ChangeEvent } from 'react';
import { mdiTranslate } from '@mdi/js';
import { Icon } from '@mdi/react';
import cx from 'classnames';

import { LANGUAGES, changeLanguage, getLanguage, translate } from '@/core/i18n';

import type { Language } from '@/core/i18n';

type Props = {
  className?: string;
};

const LanguageSelector = ({ className }: Props) => {
  const language = getLanguage();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    changeLanguage(event.target.value as Language);
  };

  return (
    <label className={cx('flex cursor-pointer items-center gap-x-2', className)}>
      <Icon path={mdiTranslate} size={1} />
      <select
        aria-label={translate('common.language')}
        className="cursor-pointer appearance-none bg-transparent font-semibold focus:outline-hidden"
        onChange={handleChange}
        value={language}
      >
        {LANGUAGES.map(option => (
          <option key={option.id} value={option.id} className="bg-panel-background text-panel-text">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default LanguageSelector;
