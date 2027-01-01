import { useEffect, useState } from 'react';
// import type { UserSettings } from "@/types/userSettings";
import { Button } from '@/components/ui/button';
import { useUserSettings } from '@/contexts/userSettingsContext';

export const SettingsPage = () => {
  // const [settings, setSettings] = useState<UserSettings>();
  const { settings, getUserSettings, setUserSettings } = useUserSettings();

  useEffect(() => {
    // const initSettings = async () => {
    //   const data = await window.ipc.getUserSettings();
    //   setSettings(data);
    // };
    // initSettings();
    getUserSettings();
  }, []);

  const handleUpdateSettings = async (name: string) => {
    const newSettings = { name };
    // await window.ipc.setUserSettings(newSettings);
    // setSettings(newSettings);
    await setUserSettings(newSettings);
    alert('設定を更新しました');
  };

  return (
    <>
      <title>設定</title>
      <h1>設定</h1>
      <div>
        <Button onClick={() => handleUpdateSettings('山田')}>
          名前更新（山田）
        </Button>
        <Button onClick={() => handleUpdateSettings('田中')}>
          名前更新（田中）
        </Button>
      </div>
      <div>{JSON.stringify(settings)}</div>
    </>
  );
};
