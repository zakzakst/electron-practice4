import { Routes, Route } from 'react-router';
import { UserSettingsProvider } from './contexts/userSettingsContext';
import { DefaultLayout } from './layouts/DefaultLayout';
import { HomePage } from './pages/HomePage';
import { SettingsPage } from './pages/SettingsPage';
import { OtherPage } from './pages/OtherPage';

export default function App() {
  return (
    <UserSettingsProvider>
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<OtherPage title="その他" />} />
        </Route>
      </Routes>
    </UserSettingsProvider>
  );
}
