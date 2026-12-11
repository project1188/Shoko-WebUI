import { useMutation } from '@tanstack/react-query';

import { axios } from '@/core/axios';
import { translate } from '@/core/i18n';
import { getImageEntityLabel } from '@/core/react-query/image-management/helpers';
import { invalidateQueries } from '@/core/react-query/queryClient';
import toast from '@/core/toast';

import type {
  DeleteSeriesRequestType,
  RefreshAniDBSeriesRequestType,
  RefreshSeriesAniDBInfoRequestType,
  UploadSeriesImageRequestType,
  WatchSeriesEpisodesRequestType,
} from '@/core/react-query/series/types';
import type { ImageEntityValues } from '@/core/types/api/common';
import type { SeriesAniDBSearchResult } from '@/core/types/api/series';

export const useDeleteSeriesMutation = () =>
  useMutation({
    mutationFn: ({ seriesId, ...params }: DeleteSeriesRequestType) => axios.delete(`Series/${seriesId}`, { params }),
    onSuccess: () => {
      invalidateQueries(['filter']);
      invalidateQueries(['series', 'without-files']);
    },
  });

// This is actually a query but we had to declare it as mutation to use it properly as lazy query.
export const useGetSeriesAniDBMutation = () =>
  useMutation<SeriesAniDBSearchResult, unknown, number>({
    mutationFn: (anidbId: number) => axios.get(`Series/AniDB/${anidbId}`),
  });

export const useOverrideSeriesTitleMutation = (seriesId: number) =>
  useMutation({
    mutationFn: (Title: string) => axios.post(`Series/${seriesId}/OverrideTitle`, { Title }),
    onSuccess: (_) => {
      toast.success(translate('messages.series.nameUpdated'));
      invalidateQueries(['series', seriesId, 'data']);
    },
    onError: () => toast.error(translate('messages.series.nameUpdateFailed')),
  });

export const useRefreshAniDBSeriesMutation = () =>
  useMutation<boolean, unknown, RefreshAniDBSeriesRequestType>({
    mutationFn: ({ anidbID, ...params }: RefreshAniDBSeriesRequestType) =>
      axios.post(
        `Series/AniDB/${anidbID}/Refresh`,
        null,
        { params },
      ),
    onSuccess: (response, { anidbID }) => {
      if (!response) throw Error(); // Consider 'false' response as error.

      invalidateQueries(['series', 'anidb', anidbID]);
    },
  });

export const useRefreshSeriesAniDBInfoMutation = (seriesId: number) =>
  useMutation({
    mutationFn: (params: RefreshSeriesAniDBInfoRequestType) =>
      axios.post(`Series/${seriesId}/AniDB/Refresh`, null, { params }),
    onSuccess: () => toast.success(translate('messages.series.anidbRefreshQueued')),
  });

export const useRehashSeriesFilesMutation = (seriesId: number) =>
  useMutation({
    mutationFn: () => axios.post(`Series/${seriesId}/File/Rehash`),
    onSuccess: () => toast.success(translate('messages.series.rehashQueued')),
  });

export const useRescanSeriesFilesMutation = (seriesId: number) =>
  useMutation({
    mutationFn: () => axios.post(`Series/${seriesId}/File/Rescan`),
    onSuccess: () => toast.success(translate('messages.series.rescanQueued')),
  });

export const useVoteSeriesMutation = (seriesId: number) =>
  useMutation({
    mutationFn: (rating: number) => axios.post(`Series/${seriesId}/Vote`, { Value: rating, MaxValue: 10 }),
    onSuccess: (_) => {
      toast.success(translate('messages.series.voted'));
      invalidateQueries(['series', seriesId, 'data']);
    },
    onError: () => toast.error(translate('messages.series.voteFailed')),
  });

export const useWatchSeriesEpisodesMutation = (seriesId: number) =>
  useMutation({
    mutationFn: (params: WatchSeriesEpisodesRequestType) =>
      axios.post(`Series/${seriesId}/Episode/Watched`, null, { params }),
    onSuccess: (_, { value }) => {
      toast.success(translate(value ? 'messages.series.watched' : 'messages.series.unwatched'));
      invalidateQueries(['series', seriesId, 'data']);
      invalidateQueries(['series', seriesId, 'episodes']);
    },
    onError: (_, { value }) =>
      toast.error(translate(value ? 'messages.series.watchFailed' : 'messages.series.unwatchFailed')),
  });

export const useAutoSearchTmdbMatchMutation = (seriesId: number) =>
  useMutation({
    mutationFn: () => axios.post(`Series/${seriesId}/TMDB/Action/AutoSearch`),
    onSuccess: () => toast.success(translate('messages.series.tmdbAutoSearchQueued')),
  });

export const useRefreshSeriesTMDBInfoMutation = (seriesId: number) =>
  useMutation({
    mutationFn: () =>
      Promise.all([
        axios.post(`Series/${seriesId}/TMDB/Show/Action/Refresh`, {}),
        axios.post(`Series/${seriesId}/TMDB/Movie/Action/Refresh`, {}),
      ]),
    onSuccess: () => toast.success(translate('messages.series.tmdbRefreshQueued')),
  });

export const useUpdateSeriesTMDBImagesMutation = (seriesId: number) =>
  useMutation({
    mutationFn: ({ force = false }: { force?: boolean }) =>
      Promise.all([
        axios.post(`Series/${seriesId}/TMDB/Show/Action/DownloadImages`, { force }),
        axios.post(`Series/${seriesId}/TMDB/Movie/Action/DownloadImages`, { force }),
      ]),
    onSuccess: () => toast.success(translate('messages.series.tmdbImagesQueued')),
  });

export const useRelocateSeriesFilesMutation = (seriesId: number) =>
  useMutation({
    mutationFn: () => axios.post(`Series/${seriesId}/File/Relocate`),
    onSuccess: () => toast.success(translate('messages.series.filesRelocated')),
  });

export const useUploadSeriesImageMutation = () =>
  useMutation({
    mutationFn: async ({ file, imageType, seriesId }: UploadSeriesImageRequestType) => {
      const formData = new FormData();
      formData.append('file', file);
      return axios.post(`Series/${seriesId}/Images/${imageType}/Upload`, formData);
    },
    onSuccess: (_, { imageType, seriesId }) => {
      toast.success(translate('messages.image.uploaded', { type: getImageEntityLabel(imageType) }));
      invalidateQueries(['series', seriesId, 'images']);
    },
    onError: (_, { imageType }) =>
      toast.error(translate('messages.image.uploadFailed', { type: getImageEntityLabel(imageType) })),
  });

export const useSetSeriesPreferredImageMutation = (seriesId: number, imageType: ImageEntityValues) =>
  useMutation({
    mutationFn: (ID: string) => axios.put(`Series/${seriesId}/Images/${imageType}/Default`, { ID }),
    onSuccess: () => {
      toast.success(translate('messages.image.preferredSet', { type: getImageEntityLabel(imageType) }));
      invalidateQueries(['series', seriesId]);
    },
    onError: () =>
      toast.error(translate('messages.image.preferredSetFailed', { type: getImageEntityLabel(imageType) })),
  });

export const useUnsetSeriesPreferredImageMutation = (seriesId: number, imageType: ImageEntityValues) =>
  useMutation({
    mutationFn: () => axios.delete(`Series/${seriesId}/Images/${imageType}/Default`),
    onSuccess: () => {
      toast.success(translate('messages.image.preferredUnset', { type: getImageEntityLabel(imageType) }));
      invalidateQueries(['series', seriesId]);
    },
    onError: () =>
      toast.error(translate('messages.image.preferredUnsetFailed', { type: getImageEntityLabel(imageType) })),
  });
