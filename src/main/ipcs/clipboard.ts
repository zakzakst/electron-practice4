import { clipboard } from 'electron';

export const writeClipboard = async (text: string) => {
  await clipboard.writeText(text);
};
