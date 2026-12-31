import Store from 'electron-store';
import { DefaultUserSettings } from '@/types/userSettings';
import type { UserSettings } from '@/types/userSettings';

const userSettingsStore = new Store<{ settings: UserSettings }>({
  name: '.user-settings',
  fileExtension: '',
  // TODO: envファイルとの連携試す
  encryptionKey: 'test',
  defaults: { settings: DefaultUserSettings },
});

export const getUserSettings = async (): Promise<UserSettings> => {
  return userSettingsStore.get('settings');
};

export const setUserSettings = async (settings: UserSettings) => {
  userSettingsStore.set('settings', settings);
};
