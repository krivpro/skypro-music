'use client';

import classNames from 'classnames';
import { useCallback, useMemo, useState } from 'react';
import Track from '@/components/Track/Track';
import { Track as TrackType } from '@/types/Track.types';
import { dedupeTracksById, getTrackKey } from '@/utils/dedupeTracks';
import styles from './Centerblock.module.css';

type FilterName = 'author' | 'year' | 'genre';

type CenterblockProps = {
  tracks: TrackType[];
  title?: string;
};

const FILTER_LABELS: Record<FilterName, string> = {
  author: 'исполнителю',
  year: 'году выпуска',
  genre: 'жанру',
};

const getUniqueAuthors = (tracks: TrackType[]): string[] => {
  return [
    ...new Set(
      tracks
        .map((track) => track.author?.trim())
        .filter((author): author is string => Boolean(author)),
    ),
  ];
};

const getUniqueYears = (tracks: TrackType[]): number[] => {
  const years = tracks
    .map((track) => new Date(track.release_date).getFullYear())
    .filter((year) => !Number.isNaN(year));

  return [...new Set(years)].sort((a, b) => a - b);
};

const getUniqueGenres = (tracks: TrackType[]): string[] => {
  const genres = tracks.flatMap((track) => track.genre ?? []);

  return [
    ...new Set(
      genres.filter((genre): genre is string => Boolean(genre?.trim())),
    ),
  ];
};

export default function Centerblock({
  tracks,
  title = 'Треки',
}: CenterblockProps) {
  const [activeFilter, setActiveFilter] = useState<FilterName | null>(null);

  const uniqueTracks = useMemo(() => dedupeTracksById(tracks), [tracks]);
  const uniqueAuthors = useMemo(
    () => getUniqueAuthors(uniqueTracks),
    [uniqueTracks],
  );
  const uniqueYears = useMemo(() => getUniqueYears(uniqueTracks), [uniqueTracks]);
  const uniqueGenres = useMemo(
    () => getUniqueGenres(uniqueTracks),
    [uniqueTracks],
  );

  const handleFilterClick = useCallback((nameFilter: FilterName) => {
    setActiveFilter((prev) => (prev === nameFilter ? null : nameFilter));
  }, []);

  const getFilterItems = useCallback(
    (nameFilter: FilterName): (string | number)[] => {
      switch (nameFilter) {
        case 'author':
          return uniqueAuthors;
        case 'year':
          return uniqueYears;
        case 'genre':
          return uniqueGenres;
      }
    },
    [uniqueAuthors, uniqueYears, uniqueGenres],
  );

  return (
    <div className={styles.centerblock}>
      <div className={styles.centerblockSearch}>
        <svg className={styles.searchSvg}>
          <use xlinkHref="/img/icon/sprite.svg#icon-search" />
        </svg>
        <input
          className={styles.searchText}
          type="search"
          placeholder="Поиск"
          name="search"
        />
      </div>
      <h2 className={styles.centerblockH2}>{title}</h2>
      <div className={styles.centerblockFilter}>
        <div className={styles.filterTitle}>Искать по:</div>
        <div className={styles.filterButtons}>
          {(Object.keys(FILTER_LABELS) as FilterName[]).map((nameFilter) => (
            <div key={nameFilter} className={styles.filterWrapper}>
              <div
                className={classNames(styles.filterButton, 'btn-text', {
                  [styles.active]: activeFilter === nameFilter,
                })}
                onClick={() => handleFilterClick(nameFilter)}
              >
                {FILTER_LABELS[nameFilter]}
              </div>
              {activeFilter === nameFilter && (
                <div className={styles.filterDropdown}>
                  <div className={styles.filterList}>
                    {getFilterItems(nameFilter).map((item) => (
                      <div key={String(item)} className={styles.filterItem}>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className={styles.centerblockContent}>
        <div className={styles.contentTitle}>
          <div className={classNames(styles.playlistTitleCol, styles.col01)}>
            Трек
          </div>
          <div className={classNames(styles.playlistTitleCol, styles.col02)}>
            Исполнитель
          </div>
          <div className={classNames(styles.playlistTitleCol, styles.col03)}>
            Альбом
          </div>
          <div className={classNames(styles.playlistTitleCol, styles.col04)}>
            <svg className={styles.playlistTitleSvg}>
              <use xlinkHref="/img/icon/sprite.svg#icon-watch" />
            </svg>
          </div>
        </div>
        <div className={styles.contentPlaylist}>
          {uniqueTracks.map((track, index) => (
            <Track key={getTrackKey(track, index)} {...track} />
          ))}
        </div>
      </div>
    </div>
  );
}
