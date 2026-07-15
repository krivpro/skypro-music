'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

export const useHasMounted = (): boolean => {
  return useSyncExternalStore(subscribe, () => true, () => false);
};
