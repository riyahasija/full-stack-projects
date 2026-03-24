import { useState, useCallback } from 'react'; // Added useCallback for stability
import { promptService } from '../services/api';

export function usePromptOptimizer() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // useCallback prevents this function from being recreated on every render
  const optimize = useCallback(async (originalPrompt, taskType) => {
    // 1. Validation: Don't hit the API if the prompt is empty
    if (!originalPrompt?.trim()) {
      setError("Please enter a prompt to optimize.");
      return;
    }

    setIsLoading(true);
    setError(null);
    // Note: We don't reset 'result' here if we want to keep 
    // the old result visible until the new one arrives.
    
    try {
      const data = await promptService.optimize({
        original_prompt: originalPrompt,
        task_type: taskType,
      });

      // 2. Ensure we are setting the actual data payload
      setResult(data?.data || data); 
    } catch (err) {
      console.error("Optimization Error:", err); // Always log for debugging
      const msg = err.response?.data?.error || err.response?.data?.detail || err.message;
      setError(msg || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, isLoading, error, optimize, reset };
}