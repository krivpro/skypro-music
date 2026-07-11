import AuthInitializer from '@/components/AuthInitializer/AuthInitializer';
import Bar from '@/components/Bar/Bar';
import Nav from '@/components/Nav/Nav';
import Sidebar from '@/components/Sidebar/Sidebar';
import styles from './musicLayout.module.css';

export default function MusicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={styles.wrapper}>
      <AuthInitializer />
      <div className={styles.container}>
        <main className={styles.main}>
          <Nav />
          {children}
          <Sidebar />
        </main>
        <Bar />
      </div>
    </div>
  );
}
