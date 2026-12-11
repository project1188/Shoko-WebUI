import enActions from './actions';
import enCalendar from './calendar';
import enCollection from './collection';
import enCommon from './common';
import enDashboard from './dashboard';
import enDialogs from './dialogs';
import enFilter from './filter';
import enFirstRun from './firstRun';
import enGeneric from './generic';
import enLinking from './linking';
import enLogin from './login';
import enLogs from './logs';
import enMessages from './messages';
import enMetadata from './metadata';
import enPlugins from './plugins';
import enRenamer from './renamer';
import enSeries from './series';
import enSettings from './settings';
import enShared from './shared';
import enShell from './shell';
import enStatus from './status';
import enUnrecognized from './unrecognized';
import enUtilities from './utilities';

const enTranslations = {
  ...enActions,
  ...enCalendar,
  ...enCollection,
  ...enCommon,
  ...enDashboard,
  ...enDialogs,
  ...enFilter,
  ...enFirstRun,
  ...enGeneric,
  ...enLinking,
  ...enLogin,
  ...enLogs,
  ...enMessages,
  ...enMetadata,
  ...enPlugins,
  ...enRenamer,
  ...enSeries,
  ...enSettings,
  ...enShared,
  ...enShell,
  ...enStatus,
  ...enUnrecognized,
  ...enUtilities,
};

export type TranslationKey = keyof typeof enTranslations;

export default enTranslations;
