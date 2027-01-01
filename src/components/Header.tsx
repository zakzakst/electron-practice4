import { useMemo } from 'react';
import { useUserSettings } from '@/contexts/userSettingsContext';

export const Header = () => {
  const { settings } = useUserSettings();

  const name = useMemo<string | null>(() => {
    return settings?.name || null;
  }, [settings]);

  return <header>{name || 'ユーザー名未設定'}</header>;
};
