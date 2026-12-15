import { useEffect } from 'react';
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { MapPage } from './pages/Map';
import { CheckPage, ExamPage, PlacementPage, ReviewPage } from './pages/Quizzes';
import { SettingsPage } from './pages/Settings';
import { StatsPage } from './pages/Stats';
import { UnitSession } from './pages/UnitSession';
import { ProgressProvider, useProgress } from './store/progress';
import { configureTts, onVoicesReady } from './tts';

function Shell() {
  const { progress } = useProgress();
  const { voiceURI, rate, timeOffsetDays } = progress.settings;

  useEffect(() => {
    configureTts({ voiceURI, rate });
  }, [voiceURI, rate]);
  useEffect(() => onVoicesReady(() => {}), []);

  return (
    <>
      <nav className="nav">
        <span className="brand">日語精熟</span>
        <NavLink to="/" end>
          今日
        </NavLink>
        <NavLink to="/map">課程</NavLink>
        <NavLink to="/stats">統計</NavLink>
        <NavLink to="/settings">設定</NavLink>
        {timeOffsetDays > 0 && <span className="badge warn">時間快轉 +{timeOffsetDays} 天</span>}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/unit/:id" element={<UnitSession />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/check/:unitId" element={<CheckPage />} />
          <Route path="/exam/:level" element={<ExamPage />} />
          <Route path="/placement" element={<PlacementPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </main>
    </>
  );
}

export function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </ProgressProvider>
  );
}
