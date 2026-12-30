import { HistoryList } from "@/components/HistoryList";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";

export const HomePage = () => {
  const handleIpcSample = async () => {
    const result = await window.ipc.ipcSample();
    if (result) {
      alert(result);
    }
  };

  return (
    <>
      <HistoryList
        histories={[]}
        onClickHistory={() => {}}
        onClickEdit={() => {}}
      />
      <Button onClick={handleIpcSample}>IPC SAMPLE</Button>

      <div>
        <Link to="/other">OTHER</Link>
      </div>
    </>
  );
};
