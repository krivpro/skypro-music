'use client';

import { useEffect } from 'react';

type MusicErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function MusicError({ error, reset }: MusicErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div>
      <h2>Не удалось загрузить данные</h2>
      <p>{error.message}</p>
      <button type="button" onClick={reset}>
        Попробовать снова
      </button>
    </div>
  );
}
