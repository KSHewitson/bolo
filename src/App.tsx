import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { IconBook, IconGear, IconHome, IconLayers, IconList, IconTarget } from './components/icons';
import type { DriveAction } from './lib/drive';
import { NavContext, type Nav, type Route, type Tab } from './lib/nav';
import { Course } from './screens/Course';
import { Grammar, GrammarPage } from './screens/Grammar';
import { Library } from './screens/Library';
import { Practice } from './screens/Practice';
import { RecordScreen } from './screens/RecordScreen';
import { SessionScreen } from './screens/SessionScreen';
import { Settings } from './screens/Settings';
import { Today } from './screens/Today';
import { UnitScreen } from './screens/UnitScreen';

const TABS: { id: Tab; label: string; icon: ReactNode; title: string }[] = [
  { id: 'today', label: 'Today', icon: <IconHome />, title: 'Bolo' },
  { id: 'course', label: 'Course', icon: <IconLayers />, title: 'Course' },
  { id: 'practice', label: 'Practice', icon: <IconTarget />, title: 'Practice' },
  { id: 'grammar', label: 'Grammar', icon: <IconBook />, title: 'Grammar' },
  { id: 'library', label: 'Library', icon: <IconList />, title: 'Library' },
];

interface Entry {
  key: number;
  route: Route;
}

function renderRoute(r: Route) {
  switch (r.name) {
    case 'unit':
      return <UnitScreen unitId={r.unitId} />;
    case 'record':
      return <RecordScreen unitId={r.unitId} ids={r.ids} lesson={r.lesson} />;
    case 'add':
      return <RecordScreen unitId={r.unitId} ids={[]} />;
    case 'session':
      return <SessionScreen mode={r.mode} ids={r.ids} />;
    case 'grammar':
      return <GrammarPage kind={r.kind} id={r.id} />;
    case 'settings':
      return <Settings autorun={r.autorun} authError={r.authError} />;
  }
}

export function App({ authResult }: { authResult: { pending?: DriveAction; error?: string } | null }) {
  const [tab, setTabState] = useState<Tab>('today');
  const [stack, setStack] = useState<Entry[]>([]);
  const stackRef = useRef<Entry[]>([]);
  const nextKey = useRef(1);
  const scrolls = useRef<number[]>([]);
  stackRef.current = stack;

  // Each open page gets a browser history entry, so Android's back gesture closes pages instead of
  // leaving the app.
  useEffect(() => {
    history.replaceState({ depth: 0 }, '');
    const onPop = (e: PopStateEvent) => {
      const depth = typeof e.state?.depth === 'number' ? e.state.depth : 0;
      setStack((s) => s.slice(0, depth));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const push = useCallback((route: Route) => {
    const depth = stackRef.current.length;
    scrolls.current[depth] = window.scrollY;
    const next = [...stackRef.current, { key: nextKey.current++, route }];
    stackRef.current = next;
    history.pushState({ depth: next.length }, '');
    setStack(next);
  }, []);

  const replace = useCallback((route: Route) => {
    const next = [...stackRef.current.slice(0, -1), { key: nextKey.current++, route }];
    stackRef.current = next;
    setStack(next);
  }, []);

  const back = useCallback(() => {
    if (stackRef.current.length) history.back();
  }, []);

  const setTab = useCallback((t: Tab) => {
    setTabState(t);
    window.scrollTo(0, 0);
  }, []);

  // Scroll: new pages start at the top; returning restores where you were.
  const prevDepth = useRef(0);
  useLayoutEffect(() => {
    const depth = stack.length;
    if (depth > prevDepth.current) window.scrollTo(0, 0);
    else if (depth < prevDepth.current) window.scrollTo(0, scrolls.current[depth] ?? 0);
    prevDepth.current = depth;
  }, [stack.length]);

  // Back from Google sign-in: reopen Settings and carry on with the backup or restore.
  const handledAuth = useRef(false);
  useEffect(() => {
    if (handledAuth.current || !authResult) return;
    handledAuth.current = true;
    push({ name: 'settings', autorun: authResult.pending, authError: authResult.error });
  }, [authResult, push]);

  const nav: Nav = useMemo(() => ({ tab, setTab, push, replace, back }), [tab, setTab, push, replace, back]);
  const top = stack[stack.length - 1];
  const current = TABS.find((t) => t.id === tab)!;

  return (
    <NavContext.Provider value={nav}>
      {top ? (
        <div className="page" key={top.key}>
          {renderRoute(top.route)}
        </div>
      ) : (
        <>
          <header className="app-header">
            <h1 className={tab === 'today' ? 'brand' : ''}>
              {tab === 'today' ? (
                <>
                  Bolo <span className="brand-bn">বলো</span>
                </>
              ) : (
                current.title
              )}
            </h1>
            <button className="icon-btn" aria-label="Settings" onClick={() => push({ name: 'settings' })}>
              <IconGear />
            </button>
          </header>
          <main className="tab-body">
            {tab === 'today' && <Today />}
            {tab === 'course' && <Course />}
            {tab === 'practice' && <Practice />}
            {tab === 'grammar' && <Grammar />}
            {tab === 'library' && <Library />}
          </main>
          <nav className="tab-bar">
            {TABS.map((t) => (
              <button key={t.id} className={t.id === tab ? 'on' : ''} onClick={() => setTab(t.id)} aria-current={t.id === tab}>
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </nav>
        </>
      )}
    </NavContext.Provider>
  );
}
