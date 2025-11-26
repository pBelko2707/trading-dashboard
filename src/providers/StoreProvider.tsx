'use client';

import { ReactNode } from 'react';
import rootStore from '@/stores';
import { StoreContext } from '@/stores';

export default function StoreProvider({ children }: { children: ReactNode }) {
  return (
    <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>
  );
}
