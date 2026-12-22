import React, { useEffect, useRef, useState } from 'react';
import { ToastProvider } from './components/ui/index.jsx';
import { CommandPalette, Sidebar, Topbar, UtilityBar } from './components/Shell.jsx';
import { GroupPage, LoginPage, Overview, UseCasePage } from './components/Pages.jsx';
import { useRoute } from './lib/store.js';

export default function App() {
  const [route, go] = useRoute();
  const [menu, setMenu] = useState(false);
  const [palette, setPalette] = useState(false);
  const main = useRef(null);

  useEffect(() => {
    const k = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(true); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  useEffect(() => { main.current?.scrollTo({ top: 0 }); }, [route.role, route.gi, route.fi]);

  if (!route.role) return <ToastProvider><LoginPage go={go} /></ToastProvider>;

  const page = route.gi == null ? <Overview role={route.role} go={go} />
    : route.fi == null ? <GroupPage key={route.gi} route={route} go={go} />
    : <UseCasePage route={route} go={go} />;

  return (
    <ToastProvider>
      <div className="flex h-full flex-col">
        <UtilityBar />
        <div className="flex min-h-0 flex-1">
          <Sidebar route={route} go={go} open={menu} onClose={() => setMenu(false)} />
          <div ref={main} className="scroll-thin flex-1 min-w-0 overflow-y-auto">
            <Topbar route={route} go={go} onMenu={() => setMenu(true)} onSearch={() => setPalette(true)} />
            <main>{page}</main>
            <footer className="mt-6 bg-ink-900 px-8 py-6 text-[12.5px] text-white/70">
              <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3">
                <span className="font-bold text-white">EduSmart Campus</span>
                <span>Nền tảng học tập & thư viện số · Trung tâm hỗ trợ trong ứng dụng · © 2026</span>
              </div>
            </footer>
          </div>
        </div>
      </div>
      <CommandPalette open={palette} onClose={() => setPalette(false)} go={go} role={route.role} />
    </ToastProvider>
  );
}
