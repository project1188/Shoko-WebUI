import { Link } from 'react-router';

import AgendaView from '@/components/Calendar/Agenda/AgendaView';
import MonthView from '@/components/Calendar/Month/MonthView';
import PaneState, { PaneMessage } from '@/components/Calendar/PaneState';
import WeekView from '@/components/Calendar/Week/WeekView';
import { translate } from '@/core/i18n';

import type { CalendarEntryType } from '@/core/react-query/airing-schedule/types';
import type { Dayjs } from '@/core/util';
import type { CalendarViewType } from '@/core/utilities/airingSchedule';

type Props = {
  date: Dayjs;
  end: Dayjs;
  entries: Map<string, CalendarEntryType[]>;
  hasEnabledProvider: boolean;
  isError: boolean;
  isPending: boolean;
  now: Dayjs;
  onRetry: () => void;
  onShowDay: (day: Dayjs) => void;
  start: Dayjs;
  view: CalendarViewType;
};

const CalendarContent = (
  { date, end, entries, hasEnabledProvider, isError, isPending, now, onRetry, onShowDay, start, view }: Props,
) => {
  if (isPending || isError) {
    return <PaneState errorText={translate('calendar.content.failedToLoad')} isError={isError} onRetry={onRetry} />;
  }

  // An empty month or week still shows its grid; only the agenda, which lists days with airings, says so.
  if (view === 'agenda') {
    if (entries.size > 0) return <AgendaView start={start} end={end} entries={entries} now={now} />;
    if (hasEnabledProvider) {
      return (
        <PaneMessage title={translate('calendar.content.nothingAirs')}>
          {translate('calendar.content.tryAnotherPeriod')}
        </PaneMessage>
      );
    }
    return (
      <PaneMessage title={translate('calendar.content.noProvider')}>
        {translate('calendar.content.adminHint')}&nbsp;
        <Link to="/webui/settings/airing-schedule" className="text-panel-text-primary">
          {translate('calendar.content.adminHintLink')}
        </Link>
        {translate('calendar.content.adminHintSuffix')}
      </PaneMessage>
    );
  }

  if (view === 'month') {
    return <MonthView date={date} start={start} end={end} entries={entries} now={now} onShowDay={onShowDay} />;
  }
  return <WeekView start={start} end={end} entries={entries} now={now} />;
};

export default CalendarContent;
