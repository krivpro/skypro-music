'use client';

import classNames from 'classnames';
import { useCallback, useMemo, useState } from 'react';
import Track from '@/components/Track/Track';
import { Track as TrackType } from '@/types/Track.types';
import { dedupeTracksById, getTrackKey } from '@/utils/dedupeTracks';
import {
  defaultTrackFilters,
  filterTracks,
  getUniqueAuthors,
  getUniqueGenres,
  getUniqueYears,
  TrackFiltersState,
} from '@/utils/filterTracks';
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

export default function Centerblock({
  tracks,
  title = 'Треки',
}: CenterblockProps) {
  const [activeFilter, setActiveFilter] = useState<FilterName | null>(null);
  const [filters, setFilters] =
    useState<TrackFiltersState>(defaultTrackFilters);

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

  const filteredTracks = useMemo(
    () => filterTracks(uniqueTracks, filters),
    [filters, uniqueTracks],
  );

  const handleFilterClick = useCallback((nameFilter: FilterName) => {
    setActiveFilter((prev) => (prev === nameFilter ? null : nameFilter));
  }, []);

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const search = event.target.value;

      setFilters((prev) => ({ ...prev, search }));
    },
    [],
  );

  const handleAuthorSelect = useCallback((author: string) => {
    setFilters((prev) => ({
      ...prev,
      author: prev.author === author ? null : author,
    }));
  }, []);

  const handleGenreSelect = useCallback((genre: string) => {
    setFilters((prev) => ({
      ...prev,
      genre: prev.genre === genre ? null : genre,
    }));
  }, []);

  const handleYearSelect = useCallback((year: number) => {
    setFilters((prev) => ({
      ...prev,
      year: prev.year === year ? null : year,
    }));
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

  const isFilterButtonActive = useCallback(
    (nameFilter: FilterName) => {
      if (activeFilter === nameFilter) {
        return true;
      }

      switch (nameFilter) {
        case 'author':
          return filters.author !== null;
        case 'year':
          return filters.year !== null;
        case 'genre':
          return filters.genre !== null;
      }
    },
    [activeFilter, filters.author, filters.genre, filters.year],
  );

  const isFilterItemActive = useCallback(
    (nameFilter: FilterName, item: string | number) => {
      switch (nameFilter) {
        case 'author':
          return filters.author === item;
        case 'year':
          return filters.year === item;
        case 'genre':
          return filters.genre === item;
      }
    },
    [filters.author, filters.genre, filters.year],
  );

  const handleFilterItemClick = useCallback(
    (nameFilter: FilterName, item: string | number) => {
      switch (nameFilter) {
        case 'author':
          handleAuthorSelect(String(item));
          break;
        case 'year':
          handleYearSelect(Number(item));
          break;
        case 'genre':
          handleGenreSelect(String(item));
          break;
      }
    },
    [handleAuthorSelect, handleGenreSelect, handleYearSelect],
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
          value={filters.search}
          onChange={handleSearchChange}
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
                  [styles.active]: isFilterButtonActive(nameFilter),
                })}
                onClick={() => handleFilterClick(nameFilter)}
              >
                {FILTER_LABELS[nameFilter]}
              </div>
              {activeFilter === nameFilter && (
                <div className={styles.filterDropdown}>
                  <div className={styles.filterList}>
                    {getFilterItems(nameFilter).map((item) => (
                      <div
                        key={String(item)}
                        className={classNames(styles.filterItem, {
                          [styles.filterItemActive]: isFilterItemActive(
                            nameFilter,
                            item,
                          ),
                        })}
                        onClick={() => handleFilterItemClick(nameFilter, item)}
                      >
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
          {filteredTracks.map((track, index) => (
            <Track key={getTrackKey(track, index)} {...track} />
          ))}
        </div>
      </div>
    </div>
  );
}
