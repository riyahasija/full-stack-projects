import { useState, useEffect } from 'react';
import { promptService } from '../services/api';

export function usePromptHistory() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchHistory = async () => {
    setIsLoading(true);
    try {
      const data = await promptService.getHistory();
      setHistory(data.history || []);
    } catch {
      setHistory([]);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteItem = async (id) => {
    try {
      await promptService.deletePrompt(id);
      setHistory(prev => prev.filter(item => item.id !== id));
    } catch {}
  };

  useEffect(() => { fetchHistory(); }, []);

  return { history, isLoading, fetchHistory, deleteItem };
}
