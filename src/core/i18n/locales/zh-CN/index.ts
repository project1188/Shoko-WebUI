import zhActions from './actions';
import zhCalendar from './calendar';
import zhCollection from './collection';
import zhCommon from './common';
import zhDashboard from './dashboard';
import zhDialogs from './dialogs';
import zhFilter from './filter';
import zhFirstRun from './firstRun';
import zhGeneric from './generic';
import zhLinking from './linking';
import zhLogin from './login';
import zhLogs from './logs';
import zhMessages from './messages';
import zhMetadata from './metadata';
import zhPlugins from './plugins';
import zhRenamer from './renamer';
import zhSeries from './series';
import zhSettings from './settings';
import zhShared from './shared';
import zhShell from './shell';
import zhStatus from './status';
import zhUnrecognized from './unrecognized';
import zhUtilities from './utilities';

import type { TranslationKey } from '@/core/i18n/locales/en';
import type { TranslationValue } from '@/core/i18n/types';

const zhTranslations: Partial<Record<TranslationKey, TranslationValue>> = {
  ...zhActions,
  ...zhCalendar,
  ...zhCollection,
  ...zhCommon,
  ...zhDashboard,
  ...zhDialogs,
  ...zhFilter,
  ...zhFirstRun,
  ...zhGeneric,
  ...zhLinking,
  ...zhLogin,
  ...zhLogs,
  ...zhMessages,
  ...zhMetadata,
  ...zhPlugins,
  ...zhRenamer,
  ...zhSeries,
  ...zhSettings,
  ...zhShared,
  ...zhShell,
  ...zhStatus,
  ...zhUnrecognized,
  ...zhUtilities,
};

export default zhTranslations;
