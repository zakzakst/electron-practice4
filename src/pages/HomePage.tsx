import { useEffect, useState } from 'react';
import { ClipboardHistory } from '@/types/clipboardHistory';
import { HistoryList } from '@/components/HistoryList';
import { Link } from 'react-router';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const HomePage = () => {
  const [histories, setHistories] = useState<ClipboardHistory[]>([]);
  const [inputText, setInputText] = useState<string>('');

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

  const handleAddHistories = async () => {
    const newHistories = [...histories, inputText];
    await window.ipc.saveHistories(newHistories);
    setHistories(newHistories);
    setInputText('');
    alert('履歴を保存しました');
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

      <div className="mt-4">
        <div className="grid grid-cols-[1fr_80px] gap-1">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <Button onClick={handleAddHistories}>追加</Button>
        </div>
      </div>
    </>
  );
};
