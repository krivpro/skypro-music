import cn from 'classnames';
import Track from '@/components/Track/Track';
import styles from './Centerblock.module.css';

const tracks = [
  {
    title: 'Guilt',
    author: 'Nero',
    album: 'Welcome Reality',
    time: '4:44',
  },
  {
    title: 'Elektro',
    author: 'Dynoro, Outwork, Mr. Gee',
    album: 'Elektro',
    time: '2:22',
  },
  {
    title: "I'm Fire",
    author: 'Ali Bakgor',
    album: "I'm Fire",
    time: '2:22',
  },
  {
    title: 'Non Stop',
    titleSpan: '(Remix)',
    author: 'Стоункат, Psychopath',
    album: 'Non Stop',
    time: '4:12',
  },
  {
    title: 'Run Run',
    titleSpan: '(feat. AR/CO)',
    author: 'Jaded, Will Clarke, AR/CO',
    album: 'Run Run',
    time: '2:54',
  },
];

export default function Centerblock() {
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
        <div className={cn(styles.filterButton, 'btn-text')}>исполнителю</div>
        <div className={cn(styles.filterButton, 'btn-text')}>году выпуска</div>
        <div className={cn(styles.filterButton, 'btn-text')}>жанру</div>
      </div>
      <div className={styles.centerblockContent}>
        <div className={styles.contentTitle}>
          <div className={cn(styles.playlistTitleCol, styles.col01)}>Трек</div>
          <div className={cn(styles.playlistTitleCol, styles.col02)}>
            Исполнитель
          </div>
          <div className={cn(styles.playlistTitleCol, styles.col03)}>Альбом</div>
          <div className={cn(styles.playlistTitleCol, styles.col04)}>
            <svg className={styles.playlistTitleSvg}>
              <use xlinkHref="/img/icon/sprite.svg#icon-watch" />
            </svg>
          </div>
        </div>
        <div className={styles.contentPlaylist}>
          {tracks.map((track) => (
            <Track key={track.title} {...track} />
          ))}
        </div>
      </div>
    </div>
  );
}
