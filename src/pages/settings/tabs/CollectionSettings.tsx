import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { keys } from 'lodash';

import LanguagesModal from '@/components/Dialogs/LanguagesModal';
import TextSourcesModal from '@/components/Dialogs/TextSourcesModal';
import Checkbox from '@/components/Input/Checkbox';
import InsetPanel from '@/components/Panels/InsetPanel';
import LanguageOrderList from '@/components/Settings/LanguageOrderList';
import OrderList from '@/components/Settings/OrderList';
import SettingsHeader from '@/components/Settings/SettingsHeader';
import TextSourceLabel from '@/components/Settings/TextSourceLabel';
import { translate } from '@/core/i18n';
import { getTextSourceOrder, getTextSources } from '@/core/react-query/metadata/helpers';
import { useMetadataLinkSourcesQuery, useMetadataProvidersQuery } from '@/core/react-query/metadata/queries';
import useSettingsContext from '@/hooks/useSettingsContext';

type TextSourceOrderKeyType = 'DescriptionSourceOrder' | 'EpisodeTitleSourceOrder' | 'SeriesTitleSourceOrder';

const textSourceOrderNames: Record<TextSourceOrderKeyType, string> = {
  SeriesTitleSourceOrder: 'Series Title',
  EpisodeTitleSourceOrder: 'Episode Title',
  DescriptionSourceOrder: 'Description',
};

const textSourceOrderLabels: Record<TextSourceOrderKeyType, string> = {
  SeriesTitleSourceOrder: translate('settings.collection.seriesTitleSource'),
  EpisodeTitleSourceOrder: translate('settings.collection.episodeTitleSource'),
  DescriptionSourceOrder: translate('settings.collection.descriptionSource'),
};

const CollectionSettings = () => {
  const { newSettings, setNewSettings } = useSettingsContext();
  const [showLanguagesModal, setShowLanguagesModal] = useState<'Series' | 'Episode' | 'Description' | null>(null);
  const [showSourcesModal, setShowSourcesModal] = useState<TextSourceOrderKeyType | null>(null);

  // `Metadata/Source` names the sources and has their icons; the providers name the plugins serving them.
  const linkSourcesQuery = useMetadataLinkSourcesQuery();
  const providersQuery = useMetadataProvidersQuery();
  const textSources = getTextSources(linkSourcesQuery.data, providersQuery.data);

  const {
    AutoGroupSeries,
    AutoGroupSeriesRelationExclusions,
    AutoGroupSeriesUseScoreAlgorithm,
    Language,
  } = newSettings;

  const handleLanguageOrderChange = (
    key: 'DescriptionLanguageOrder' | 'EpisodeTitleLanguageOrder' | 'SeriesTitleLanguageOrder',
    languages: string[],
  ) => {
    setNewSettings({ ...newSettings, Language: { ...Language, [key]: languages } });
  };

  const handleSourceOrderChange = (key: TextSourceOrderKeyType, sources: string[]) => {
    setNewSettings({ ...newSettings, Language: { ...Language, [key]: sources } });
  };

  // Each source keeps the spelling the settings have it in, so a name no route lists is saved back as it was.
  const renderSourceOrder = (key: TextSourceOrderKeyType) => (
    <OrderList
      label={textSourceOrderLabels[key]}
      items={getTextSourceOrder(Language[key], textSources).map((source, index) => ({
        key: Language[key][index],
        content: <TextSourceLabel source={source} />,
      }))}
      onOrderChange={sources => handleSourceOrderChange(key, sources)}
      onAdd={() => setShowSourcesModal(key)}
      addTooltip={translate('settings.collection.addSource')}
      isPending={linkSourcesQuery.isPending}
      errorMessage={linkSourcesQuery.isError ? translate('settings.collection.sourcesLoadFailed') : undefined}
      emptyStateMessage={translate('settings.collection.noSourceSet')}
    />
  );

  const exclusionMapping = {
    dissimilarTitles: {
      id: 'AllowDissimilarTitleExclusion',
      name: translate('settings.collection.relationDissimilarTitles'),
    },
    prequel: {
      id: 'prequel',
      name: translate('settings.collection.relationPrequel'),
    },
    sequel: {
      id: 'sequel',
      name: translate('settings.collection.relationSequel'),
    },
    ova: {
      id: 'ova',
      name: translate('settings.collection.relationOva'),
    },
    movie: {
      id: 'movie',
      name: translate('settings.collection.relationMovie'),
    },
    sameSetting: {
      id: 'same setting',
      name: translate('settings.collection.relationSameSetting'),
    },
    altSetting: {
      id: 'alternative setting',
      name: translate('settings.collection.relationAlternativeSetting'),
    },
    altVersion: {
      id: 'alternative version',
      name: translate('settings.collection.relationAlternativeVersion'),
    },
    parentStory: {
      id: 'parent story',
      name: translate('settings.collection.relationParentStory'),
    },
    sideStory: {
      id: 'side story',
      name: translate('settings.collection.relationSideStory'),
    },
    fullStory: {
      id: 'full story',
      name: translate('settings.collection.relationFullStory'),
    },
    summary: {
      id: 'summary',
      name: translate('settings.collection.relationSummary'),
    },
    character: {
      id: 'character',
      name: translate('settings.collection.relationCharacter'),
    },
    other: {
      id: 'other',
      name: translate('settings.collection.relationOther'),
    },
  };

  const isExclusionKey = (id: string): id is keyof typeof exclusionMapping => id in exclusionMapping;

  const handleExclusionChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!(event.target.id in exclusionMapping)) return;
    const { checked, id } = event.target;

    if (isExclusionKey(id)) {
      if (checked) {
        const tempExclusions = [...AutoGroupSeriesRelationExclusions, exclusionMapping[id].id];
        setNewSettings({ ...newSettings, AutoGroupSeriesRelationExclusions: tempExclusions });
      } else {
        const tempExclusions = AutoGroupSeriesRelationExclusions.filter(
          exclusion => exclusion !== exclusionMapping[id].id,
        );
        setNewSettings({ ...newSettings, AutoGroupSeriesRelationExclusions: tempExclusions });
      }
    }
  };

  return (
    <>
      <SettingsHeader title={translate('settings.collection.title')}>
        {translate('settings.collection.description')}
      </SettingsHeader>

      <div className="border-b border-panel-border" />

      {/* Language Settings */}
      <div className="flex flex-col gap-y-6">
        <div className="flex items-center font-semibold">{translate('settings.collection.languageOptions')}</div>
        <div className="flex flex-col gap-y-1">
          <Checkbox
            label={translate('settings.collection.alsoUseSynonyms')}
            id="LanguageUseSynonyms"
            isChecked={Language.UseSynonyms}
            onChange={event =>
              setNewSettings({
                ...newSettings,
                Language: { ...Language, UseSynonyms: event.target.checked },
              })}
            justify
          />
          <div className="flex flex-col gap-y-3">
            <LanguageOrderList
              label={translate('settings.collection.seriesTitleLanguage')}
              order={Language.SeriesTitleLanguageOrder}
              onAddLanguage={() => setShowLanguagesModal('Series')}
              onOrderChange={languages => handleLanguageOrderChange('SeriesTitleLanguageOrder', languages)}
            />
            {renderSourceOrder('SeriesTitleSourceOrder')}
            <LanguageOrderList
              label={translate('settings.collection.episodeTitleLanguage')}
              order={Language.EpisodeTitleLanguageOrder}
              onAddLanguage={() => setShowLanguagesModal('Episode')}
              onOrderChange={languages => handleLanguageOrderChange('EpisodeTitleLanguageOrder', languages)}
            />
            {renderSourceOrder('EpisodeTitleSourceOrder')}
            <LanguageOrderList
              label={translate('settings.collection.descriptionLanguage')}
              order={Language.DescriptionLanguageOrder}
              onAddLanguage={() => setShowLanguagesModal('Description')}
              onOrderChange={languages => handleLanguageOrderChange('DescriptionLanguageOrder', languages)}
            />
            {renderSourceOrder('DescriptionSourceOrder')}
            <div className="text-sm opacity-65">
              {translate('settings.collection.userTitlesNote')}
            </div>
          </div>
        </div>
        <LanguagesModal type={showLanguagesModal} onClose={() => setShowLanguagesModal(null)} />
        <TextSourcesModal
          type={showSourcesModal && textSourceOrderNames[showSourcesModal]}
          order={showSourcesModal ? Language[showSourcesModal] : []}
          sources={textSources}
          onOrderChange={sources => showSourcesModal && handleSourceOrderChange(showSourcesModal, sources)}
          onClose={() => setShowSourcesModal(null)}
        />
      </div>

      <div className="border-b border-panel-border" />

      {/*   Relation Settings */}
      <div className="flex flex-col gap-y-6">
        <div className="flex items-center font-semibold">{translate('settings.collection.relationOptions')}</div>
        <div className="flex flex-col gap-y-1">
          <Checkbox
            justify
            label={translate('settings.collection.autoGroupSeries')}
            id="auto-group-series"
            isChecked={AutoGroupSeries}
            onChange={event => setNewSettings({ ...newSettings, AutoGroupSeries: event.target.checked })}
          />
          <Checkbox
            justify
            label={translate('settings.collection.relationWeighing')}
            id="auto-group-using-score"
            isChecked={AutoGroupSeriesUseScoreAlgorithm}
            onChange={event =>
              setNewSettings({ ...newSettings, AutoGroupSeriesUseScoreAlgorithm: event.target.checked })}
          />
          {translate('settings.collection.excludeRelations')}
          <InsetPanel className="mt-2 flex flex-col gap-y-1.5 px-4 py-2">
            {keys(exclusionMapping).map((item: keyof typeof exclusionMapping) => (
              <Checkbox
                justify
                label={exclusionMapping[item].name}
                id={item}
                isChecked={AutoGroupSeriesRelationExclusions.includes(exclusionMapping[item].id)}
                onChange={handleExclusionChange}
                key={item}
              />
            ))}
          </InsetPanel>
        </div>
      </div>
      <div className="border-b border-panel-border" />
    </>
  );
};

export default CollectionSettings;
