import { useSyncExternalStore } from 'react';
import { getLang, subscribeLang, type Lang } from './index';

/** Re-renders the component when the language changes. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribeLang, getLang, getLang);
}
