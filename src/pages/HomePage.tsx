import { useEffect, useState } from 'react';
import { ClipboardHistory } from '@/types/clipboardHistory';
import { HistoryList } from '@/components/HistoryList';
import { Link } from 'react-router';

export const HomePage = () => {
  const [histories, setHistories] = useState<ClipboardHistory[]>([]);

  useEffect(() => {
    window.ipc.getHistories().then((data) => {
      setHistories(data);
    });
  }, []);

  const handleClickHistory = () => {
    console.log('handleClickHistory');
  };

  const handleClickEdit = () => {
    console.log('handleClickEdit');
  };

  return (
    <>
      <HistoryList
        histories={histories}
        onClickHistory={handleClickHistory}
        onClickEdit={handleClickEdit}
      />

      <div>
        <Link to="/other">OTHER</Link>
      </div>
    </>
  );
};
