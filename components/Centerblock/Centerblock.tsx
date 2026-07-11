'use client';

import classNames from 'classnames';
import { useMemo, useState } from 'react';
import Track from '@/components/Track/Track';
import { data } from '@/data';
import styles from './Centerblock.module.css';

type FilterName = 'author' | 'year' | 'genre';

const FILTER_LABELS: Record<FilterName, string> = {
  author: 'исполнителю',
  year: 'году выпуска',
  genre: 'жанру',
};

const getUniqueAuthors = (tracks: typeof data): string[] => {
  return [...new Set(tracks.map((track) => track.author))];
};

const getUniqueYears = (tracks: typeof data): number[] => {
  const years = tracks.map((track) =>
    new Date(track.release_date).getFullYear(),
  );

  return [...new Set(years)].sort((a, b) => a - b);
};

const getUniqueGenres = (tracks: typeof data): string[] => {
  const genres = tracks.flatMap((track) => track.genre);

  return [...new Set(genres)];
};

export default function Centerblock() {
  const [activeFilter, setActiveFilter] = useState<FilterName | null>(null);

  const uniqueAuthors = useMemo(() => getUniqueAuthors(data), []);
  const uniqueYears = useMemo(() => getUniqueYears(data), []);
  const uniqueGenres = useMemo(() => getUniqueGenres(data), []);

  const handleFilterClick = (nameFilter: FilterName) => {
    setActiveFilter((prev) => (prev === nameFilter ? null : nameFilter));
  };

  const getFilterItems = (nameFilter: FilterName): (string | number)[] => {
    switch (nameFilter) {
      case 'author':
        return uniqueAuthors;
      case 'year':
        return uniqueYears;
      case 'genre':
        return uniqueGenres;
    }
  };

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
      <h2 className={styles.centerblockH2}>Треки</h2>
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
          {data.map((track) => (
            <Track key={track._id} {...track} />
          ))}
        </div>
      </div>
    </div>
  );
}
