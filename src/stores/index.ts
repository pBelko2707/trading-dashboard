import { createContext, useContext } from 'react';
import TradesStore from './tradesStore';

class RootStore {
  tradesStore: TradesStore;

  constructor() {
    this.tradesStore = new TradesStore();
  }
}

const rootStore = new RootStore();
export const StoreContext = createContext(rootStore);

export const useStore = () => {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return store;
};

export default rootStore;
