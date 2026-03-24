import { useState, useRef } from 'react';
import PromptInput from './components/PromptInput';
import OptimizationResults from './components/OptimizationResults';
import PromptScoreDisplay from './components/PromptScoreDisplay';
import PromptComparisonView from './components/PromptComparisonView';
import PromptHistory from './components/PromptHistory';
import LoadingSkeleton from './components/LoadingSkeleton';
import { usePromptOptimizer } from './hooks/usePromptOptimizer';
import { usePromptHistory } from './hooks/usePromptHistory';

function Navbar() {
  return (
    <header className="border-b border-forge-border bg-forge-surface/60 backdrop-blur sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-forge-accent font-mono text-lg font-bold">⚡</span>
          <span className="font-display font-bold text-white tracking-tight">PromptForge</span>
          <span className="hidden sm:inline text-xs text-gray-500 font-mono ml-1">/ AI Optimizer</span>
        </div>
        <a href="https://platform.openai.com" target="_blank" rel="noopener noreferrer"
           className="text-xs text-gray-500 hover:text-forge-accent transition-colors font-mono">
          Powered by GPT-4o
        </a>
      </div>
    </header>
  );
}

export default function App() {
  const { result, isLoading, error, optimize, reset } = usePromptOptimizer();
  const { history, isLoading: histLoading, fetchHistory, deleteItem } = usePromptHistory();
  const [activeTab, setActiveTab] = useState('optimize');
  const [reusePrompt, setReusePrompt] = useState('');
  const resultsRef = useRef(null);

  const handleOptimize = async (prompt, taskType) => {
    reset();
    await optimize(prompt, taskType);
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  };

  const handleReuse = (prompt) => {
    setReusePrompt(prompt);
    setActiveTab('optimize');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    await deleteItem(id);
  };

  return (
    <div className="min-h-screen bg-forge-bg">
      <Navbar />

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <div className="text-center mb-8">
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white leading-tight mb-3">
            Write Prompts That
            <span className="text-forge-accent"> Actually Work</span>
          </h1>
          <p className="text-gray-400 text-base max-w-xl mx-auto font-body">
            Paste any prompt. PromptForge analyzes it, improves it using prompt engineering
            best practices, and scores it across 5 quality dimensions.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-2 mb-6 bg-forge-surface border border-forge-border rounded-xl p-1 w-fit mx-auto">
          {[['optimize', '⚡ Optimize'], ['history', '📋 History']].map(([tab, label]) => (
            <button key={tab} onClick={() => { setActiveTab(tab); if (tab === 'history') fetchHistory(); }}
              className={`px-5 py-2 rounded-lg text-sm font-display font-semibold transition-all
                          ${activeTab === tab
                            ? 'bg-forge-accent text-white shadow-glow-sm'
                            : 'text-gray-400 hover:text-white'}`}>
              {label}
            </button>
          ))}
        </div>

        {/* ===== OPTIMIZE TAB ===== */}
        {activeTab === 'optimize' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left column: input */}
            <div className="flex flex-col gap-6">
              <PromptInput
                onOptimize={handleOptimize}
                isLoading={isLoading}
                initialValue={reusePrompt}
              />

              {/* Error */}
              {error && (
                <div className="card p-4 border-forge-red/40 bg-forge-red/5 animate-fade-up">
                  <p className="text-sm text-red-400 flex items-center gap-2">
                    <span>⚠</span> {error}
                  </p>
                </div>
              )}
            </div>

            {/* Right column: results */}
            <div ref={resultsRef} className="flex flex-col gap-6">
              {isLoading && <LoadingSkeleton />}

              {result && !isLoading && (
                <>
                  <OptimizationResults result={result} />
                  <PromptScoreDisplay score={result.score} />
                </>
              )}

              {!result && !isLoading && (
                <div className="card p-10 flex flex-col items-center justify-center text-center gap-3 border-dashed">
                  <span className="text-4xl opacity-30">⚡</span>
                  <p className="text-gray-500 text-sm font-body">
                    Your optimized prompt, score breakdown,<br/>and improvement list will appear here.
                  </p>
                </div>
              )}
            </div>

            {/* Bottom: comparison (full width) */}
            {result && !isLoading && (
              <div className="lg:col-span-2">
                <PromptComparisonView
                  original={result.original_prompt}
                  optimized={result.optimized_prompt}
                />
              </div>
            )}
          </div>
        )}

        {/* ===== HISTORY TAB ===== */}
        {activeTab === 'history' && (
          <div className="max-w-3xl mx-auto">
            <PromptHistory
              history={history}
              isLoading={histLoading}
              onDelete={handleDelete}
              onReuse={handleReuse}
            />
          </div>
        )}
      </div>
    </div>
  );
}
