import { map } from 'lodash';

import ShokoPanel from '@/components/Panels/ShokoPanel';
import SeriesPoster from '@/components/SeriesPoster';
import { translate } from '@/core/i18n';
import { useRecommendedAnimeQuery } from '@/core/react-query/series/queries';
import { useSettingsQuery } from '@/core/react-query/settings/queries';
import { useSelector } from '@/core/store';

const RecommendedAnime = () => {
  const layoutEditMode = useSelector(state => state.mainpage.layoutEditMode);

  const { hideR18Content } = useSettingsQuery().data.WebUI_Settings.dashboard;

  const recommendedAnimeQuery = useRecommendedAnimeQuery({
    includeRestricted: !hideR18Content,
    pageSize: 20,
  });

  return (
    <ShokoPanel
      title={translate('dashboard.recommendedAnime.title')}
      isFetching={recommendedAnimeQuery.isPending}
      editMode={layoutEditMode}
      contentClassName="!flex-row gap-x-6"
    >
      {(!recommendedAnimeQuery.data || recommendedAnimeQuery.data.length === 0) && (
        <div className="flex size-full flex-col justify-center gap-y-2 pb-10 text-center">
          <div>{translate('dashboard.recommendedAnime.empty')}</div>
          <div>{translate('dashboard.recommendedAnime.emptyHint')}</div>
        </div>
      )}

      {map(
        recommendedAnimeQuery.data,
        item => (
          <SeriesPoster
            key={item.Anime.ID}
            image={item.Anime.Poster}
            title={item.Anime.Title}
            subtitle={translate('dashboard.recommendedAnime.matches', { count: item.SimilarTo })}
            shokoId={item.Anime.ShokoID}
            anidbSeriesId={item.Anime.ID}
            inCollection={!!item.Anime.ShokoID}
          />
        ),
      )}
    </ShokoPanel>
  );
};

export default RecommendedAnime;
