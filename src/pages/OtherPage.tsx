import { useEffect, useState } from 'react';
import { ClipboardHistoryItem } from '@/main/startClipboardMonitor';
import { Link } from 'react-router';

type Props = {
  title: string;
};

export const OtherPage = ({ title }: Props) => {
  const [history, setHistory] = useState<ClipboardHistoryItem[]>([]);

  useEffect(() => {
    // 保存済み履歴を取得
    window.ipc.getClipboardHistory().then(setHistory);

    // 新しい履歴を購読
    const unsubscribe = window.ipc.onClipboardHistoryNew((item) => {
      setHistory((prev) => [item, ...prev].slice(0, 100));
    });

    return unsubscribe;
  }, []);

  return (
    <>
      {history.map((item) => (
        <div key={item.id}>
          <p>{item.text}</p>

          <small>{new Date(item.createdAt).toLocaleString()}</small>
        </div>
      ))}
      <Link to="/">ホーム</Link>
    </>
  );
};
