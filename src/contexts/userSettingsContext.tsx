import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { UserSettings } from '@/types/userSettings';

type UserSettingsContextType = {
  settings: UserSettings | null;
  getUserSettings: () => Promise<void>;
  setUserSettings: (newSettings: UserSettings) => Promise<void>;
};

const UserSettingsContext = createContext<UserSettingsContextType | null>(null);

export const UserSettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<UserSettings | null>(null);

  const getUserSettings = async () => {
    console.log('getUserSettings');
    const data = await window.ipc.getUserSettings();
    setSettings(data);
  };

  const setUserSettings = async (newSettings: UserSettings) => {
    await window.ipc.setUserSettings(newSettings);
    setSettings(newSettings);
  };

  return (
    <UserSettingsContext.Provider
      value={{
        settings,
        getUserSettings,
        setUserSettings,
      }}
    >
      {children}
    </UserSettingsContext.Provider>
  );
};

export const useUserSettings = () => {
  const context = useContext(UserSettingsContext);
  if (!context) {
    throw new Error('useUserSettings must be used within UserSettingsProvider');
  }
  return context;
};
