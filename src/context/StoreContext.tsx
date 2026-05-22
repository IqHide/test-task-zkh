import { createContext, useContext, type ReactNode } from 'react';
import { rootStore, type RootStoreType } from '../store/rootStore';

const StoreContext = createContext<RootStoreType>(rootStore);

export function StoreProvider({ children }: { children: ReactNode }) {
  return (
    <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
