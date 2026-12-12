import { createContext, useContext } from 'react';
import type { DriveAction } from './drive';

export type Tab = 'today' | 'course' | 'practice' | 'grammar' | 'library';
export type Mode = 'speak' | 'listen' | 'test';

/** Full-screen pages stacked above the tabs. The Android back gesture pops them. */
export type Route =
  | { name: 'unit'; unitId: string }
  /** Record a run of sentences (a lesson) or a single one. */
  | { name: 'record'; unitId: string; ids: string[]; lesson?: boolean }
  /** Add a sentence of your own. */
  | { name: 'add'; unitId: string }
  | { name: 'session'; mode: Mode; ids: string[] }
  | { name: 'grammar'; kind: 'ref' | 'unit'; id: string }
  | { name: 'settings'; autorun?: DriveAction; authError?: string };

export interface Nav {
  tab: Tab;
  setTab: (t: Tab) => void;
  push: (r: Route) => void;
  /** Swap the top page for another one, without adding a history entry. */
  replace: (r: Route) => void;
  back: () => void;
}

export const NavContext = createContext<Nav>(null as unknown as Nav);
export const useNav = () => useContext(NavContext);
