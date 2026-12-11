import { useLayoutEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { mdiInformationOutline, mdiLoading, mdiMagnify, mdiOpenInNew } from '@mdi/js';
import { Icon } from '@mdi/react';
import { countBy, some, toNumber } from 'lodash';
import { useDebounceValue } from 'usehooks-ts';

import Button from '@/components/Input/Button';
import Input from '@/components/Input/Input';
import ModalPanel from '@/components/Panels/ModalPanel';
import AniDbRulesModal from '@/components/Utilities/Unrecognized/AniDbRulesModal';
import { ANIDB_RULES_SNOOZE_KEY, anidbPrompts } from '@/components/Utilities/Unrecognized/AniDbRulesModal.constants';
import { translate } from '@/core/i18n';
import { useRescanFileMutation } from '@/core/react-query/file/mutations';
import { useSeriesAniDBSearchQuery } from '@/core/react-query/series/queries';
import { useSelector } from '@/core/store';
import toast from '@/core/toast';
import { copyToClipboard, dayjs, getAnidbAnimeLink } from '@/core/util';
import { detectShow, findMostCommonShowName } from '@/core/utilities/auto-match-logic';

type Props = {
  show: boolean;
  onClose: (refresh?: boolean) => void;
  fileIds: number[];
  links: string[];
};

const Title = ({ count, step, stepCount }: { count: number, step: number, stepCount: number }) => (
  <div className="flex items-center gap-x-0.5 font-semibold">
    <div className="flex flex-col gap-y-1">
      <div className="flex text-xl">
        {translate('unrecognized.avdump.addSeriesTitle')}
      </div>
      <div className="flex text-base font-semibold">
        {translate('unrecognized.avdump.step', { step, stepCount })}
      </div>
    </div>
    <div className="flex grow" />
    <div className="flex gap-x-1">
      <div className="text-panel-text-important">{count < 0 ? '-' : count}</div>
      &nbsp;
      {translate(count === 1 ? 'common.file' : 'common.files')}
    </div>
  </div>
);

const StepDescription = ({ children }: { children: ReactNode }) => (
  <div className="flex justify-start gap-x-2">
    <Icon className="shrink-0" path={mdiInformationOutline} size={1} />
    <div className="flex">
      {children}
    </div>
  </div>
);

const AvDumpSeriesSelectModal = ({ fileIds, links, onClose, show }: Props) => {
  const { mutateAsync: rescanFile } = useRescanFileMutation();
  const [clickedLink, setClickedLink] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeStep, setActiveStep] = useState(1);
  const [copyFailed, setCopyFailed] = useState(false);
  const [selectedMassAddUrl, setSelectedMassAddUrl] = useState('');
  const [showAniDbRulesModal, setShowAniDbRulesModal] = useState(false);
  const [promptSeed, setPromptSeed] = useState(0);

  const [debouncedSearch] = useDebounceValue(searchText, 200);
  const searchQuery = useSeriesAniDBSearchQuery(debouncedSearch, show && !!debouncedSearch);

  const avdumpList = useSelector(state => state.utilities.avdump);
  const dumpInProgress = some(avdumpList.sessions, session => session.status === 'Running');
  const ed2kLinks = links.join('\n');
  const commonSeries = findMostCommonShowName(links.map(link => detectShow(link.split('|')[2])));
  const rulesPrompt = useMemo(() => anidbPrompts[promptSeed % anidbPrompts.length], [promptSeed]);

  const handleNextStep = () => {
    setActiveStep(activeStep + 1);
  };

  const handlePreviousStep = () => {
    setCopyFailed(false);
    setActiveStep(activeStep - 1);
  };

  const handleCopy = () => {
    copyToClipboard(ed2kLinks, translate('unrecognized.ed2kHash'))
      .then(() => setActiveStep(step => step + 1))
      .catch((error) => {
        console.error(error);
        setCopyFailed(true);
      });
  };

  const rescanFiles = () => {
    onClose(true);

    const promises = fileIds.map(fileId => rescanFile(toNumber(fileId)));

    Promise
      .allSettled(promises)
      .then((result) => {
        const failedCount = countBy(result, 'status').rejected;
        if (failedCount) toast.error(translate('unrecognized.toast.rescanFailed', { count: failedCount }));
        if (failedCount !== fileIds.length) {
          toast.success(translate('unrecognized.toast.rescanSuccess', { count: fileIds.length }));
        }
      })
      .catch(console.error);
  };

  const openAniDbPage = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    setClickedLink(true);
  };

  const hasRulesSnooze = () => {
    const snoozeUntil = localStorage.getItem(ANIDB_RULES_SNOOZE_KEY);
    return snoozeUntil != null && dayjs(snoozeUntil).isAfter(dayjs());
  };

  const handleMassAddClick = (url: string) => {
    if (hasRulesSnooze()) {
      openAniDbPage(url);
      return;
    }

    setPromptSeed(currentSeed => currentSeed + 1);
    setSelectedMassAddUrl(url);
    setShowAniDbRulesModal(true);
  };

  const handleRulesProceed = () => {
    openAniDbPage(selectedMassAddUrl);
    setShowAniDbRulesModal(false);
  };

  useLayoutEffect(() => () => {
    if (show) return;
    setSearchText('');
    setClickedLink(false);
    setCopyFailed(false);
    setActiveStep(1);
    setSelectedMassAddUrl('');
    setShowAniDbRulesModal(false);
  }, [show]);

  return (
    <ModalPanel
      show={show}
      onRequestClose={onClose}
      onAfterOpen={() => setSearchText(commonSeries)}
      header={<Title step={activeStep} stepCount={2} count={fileIds.length} />}
      size="sm"
      noPadding
    >
      <div className="flex flex-col gap-y-4 p-6">
        {activeStep === 1 && (
          <>
            <StepDescription>
              {copyFailed
                ? translate('unrecognized.avdump.manualCopy')
                : translate('unrecognized.avdump.clickCopy')}
            </StepDescription>
            <div className="flex grow rounded-lg border border-panel-border bg-panel-input p-4">
              <div className="flex h-58 flex-col gap-y-1 overflow-y-auto rounded-lg bg-panel-input pr-4 break-all">
                {links.length
                  ? links.map(link => <div key={`link-${link.split('|')[4]}`}>{link}</div>)
                  : <div>{translate('unrecognized.avdump.noFiles')}</div>}
              </div>
            </div>
            <div className="flex justify-end gap-x-2.5">
              <Button
                buttonType="secondary"
                className="flex items-center justify-center px-4 py-2"
                onClick={() => onClose(false)}
              >
                {translate('common.cancel')}
              </Button>
              {copyFailed || !links.length
                ? (
                  <Button
                    buttonType="primary"
                    className="flex items-center justify-center px-4 py-2"
                    onClick={handleNextStep}
                  >
                    {translate('unrecognized.avdump.nextStep')}
                  </Button>
                )
                : (
                  <Button
                    buttonType="primary"
                    className="flex items-center justify-center px-4 py-2"
                    onClick={handleCopy}
                  >
                    {translate('unrecognized.avdump.copyHashes')}
                  </Button>
                )}
            </div>
          </>
        )}
        {activeStep === 2 && (
          <>
            <StepDescription>
              {translate('unrecognized.avdump.searchHint')}
            </StepDescription>
            <div className="flex flex-col gap-y-2">
              <Input
                id="search"
                value={searchText}
                type="text"
                placeholder={translate('common.searchEllipsis')}
                onChange={event => setSearchText(event.target.value)}
                startIcon={mdiMagnify}
              />
              <div className="w-full rounded-lg border border-panel-border bg-panel-input p-4 capitalize">
                <div className="flex h-38 flex-col gap-y-1 overflow-x-clip overflow-y-scroll rounded-lg bg-panel-input pr-2">
                  {searchQuery.isError || searchQuery.isFetching
                    ? (
                      <div className="flex h-full items-center justify-center">
                        <Icon path={mdiLoading} size={3} spin className="text-panel-text-primary" />
                      </div>
                    )
                    : (searchQuery.data ?? []).map(result => (
                      <div key={result.ID} className="flex justify-between">
                        <button
                          type="button"
                          onClick={() => handleMassAddClick(`${getAnidbAnimeLink(result.ID)}/release/add`)}
                          data-tooltip-id="tooltip"
                          className="line-clamp-1 text-left transition-colors hover:text-panel-text-primary"
                          data-tooltip-content={translate('unrecognized.avdump.massAdd')}
                        >
                          {result.Title}
                        </button>
                        <a
                          href={getAnidbAnimeLink(result.ID)}
                          aria-label={translate('unrecognized.avdump.checkSeries')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="items-center text-panel-text-primary"
                          data-tooltip-id="tooltip"
                          data-tooltip-content={translate('unrecognized.avdump.checkSeries')}
                        >
                          <Icon path={mdiOpenInNew} size={0.833} />
                        </a>
                      </div>
                    ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-x-2.5">
              <Button
                buttonType="secondary"
                className="flex items-center justify-center px-4 py-2"
                onClick={handlePreviousStep}
              >
                {translate('unrecognized.avdump.previousStep')}
              </Button>
              <Button
                buttonType="primary"
                className="flex items-center justify-center px-4 py-2"
                disabled={!clickedLink || dumpInProgress}
                onClick={rescanFiles}
              >
                {translate('unrecognized.avdump.rescanFiles')}
              </Button>
            </div>
          </>
        )}
      </div>
      <AniDbRulesModal
        challenge={rulesPrompt}
        onClose={() => setShowAniDbRulesModal(false)}
        onProceed={handleRulesProceed}
        show={showAniDbRulesModal}
        stepDescription={
          <StepDescription>
            {translate('unrecognized.anidbRules.reviewHint')}
          </StepDescription>
        }
      />
    </ModalPanel>
  );
};

export default AvDumpSeriesSelectModal;
