'use client';

import classNames from 'classnames';
import { useCallback, useMemo, useState } from 'react';
import Track from '@/components/Track/Track';
import { dedupeTracksById, getTrackKey } from '@/utils/dedupeTracks';
import {
  defaultTrackFilters,
  filterTracks,
  getUniqueAuthors,
  getUniqueGenres,
  getUniqueYears,
  TrackFiltersState,
} from '@/utils/filterTracks';
import { FILTER_LABELS, FILTER_NAMES } from './constants';
import {
  getFilterItems,
  isFilterButtonActive,
  isFilterItemActive,
} from './helpers';
import { CenterblockProps, FilterName } from './types';
import styles from './Centerblock.module.css';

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

  const handleFilterClick = useCallback((filterName: FilterName) => {
    setActiveFilter((prev) => (prev === filterName ? null : filterName));
  }, []);

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const search = event.target.value;

      setFilters((prev) => ({ ...prev, search }));
    },
    [],
  );

  const handleFilterItemClick = useCallback(
    (filterName: FilterName, item: string | number) => {
      setFilters((prev) => {
        switch (filterName) {
          case 'author': {
            const author = String(item);
            return {
              ...prev,
              author: prev.author === author ? null : author,
            };
          }
          case 'genre': {
            const genre = String(item);
            return {
              ...prev,
              genre: prev.genre === genre ? null : genre,
            };
          }
          case 'year': {
            const year = Number(item);
            return {
              ...prev,
              year: prev.year === year ? null : year,
            };
          }
        }
      });
    },
    [],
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
          {FILTER_NAMES.map((filterName) => (
            <div key={filterName} className={styles.filterWrapper}>
              <div
                className={classNames(styles.filterButton, 'btn-text', {
                  [styles.active]: isFilterButtonActive(
                    filterName,
                    activeFilter,
                    filters,
                  ),
                })}
                onClick={() => handleFilterClick(filterName)}
              >
                {FILTER_LABELS[filterName]}
              </div>
              {activeFilter === filterName && (
                <div className={styles.filterDropdown}>
                  <div className={styles.filterList}>
                    {getFilterItems(
                      filterName,
                      uniqueAuthors,
                      uniqueYears,
                      uniqueGenres,
                    ).map((item) => (
                      <div
                        key={String(item)}
                        className={classNames(styles.filterItem, {
                          [styles.filterItemActive]: isFilterItemActive(
                            filterName,
                            item,
                            filters,
                          ),
                        })}
                        onClick={() => handleFilterItemClick(filterName, item)}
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
            <Track
              key={getTrackKey(track, index)}
              {...track}
              playlist={filteredTracks}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
