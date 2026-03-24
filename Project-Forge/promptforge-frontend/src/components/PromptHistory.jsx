import { useState } from 'react';

function scoreColor(s) {
  if (s >= 8) return 'text-emerald-400';
  if (s >= 6) return 'text-violet-400';
  if (s >= 4) return 'text-amber-400';
  return 'text-red-400';
}

const TASK_ICONS = {
  general: '✦', coding: '</>', research: '⊕',
  summarization: '≡', creative_writing: '✧'
};

export default function PromptHistory({ history, isLoading, onDelete, onReuse }) {
  const [expanded, setExpanded] = useState(null);

  if (isLoading) {
    return (
      <div className="card p-6">
        <span className="label">Prompt History</span>
        <div className="mt-4 flex flex-col gap-3">
          {[1,2,3].map(i => (
            <div key={i} className="h-16 rounded-xl shimmer" />
          ))}
        </div>
      </div>
    );
  }

  if (!history.length) {
    return (
      <div className="card p-6 flex flex-col items-center justify-center gap-2 py-10 text-center">
        <span className="text-2xl">📭</span>
        <p className="text-sm text-gray-500">No optimizations yet. Try one above!</p>
      </div>
    );
  }

  return (
    <div className="card p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="label">Prompt History</span>
        <span className="text-xs font-mono text-gray-500">{history.length} saved</span>
      </div>

      <div className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1">
        {history.map(item => (
          <div key={item.id}
               className="bg-forge-surface border border-forge-border rounded-xl overflow-hidden
                          hover:border-forge-accent/40 transition-all duration-150">
            {/* Row */}
            <div className="flex items-center gap-3 p-3 cursor-pointer"
                 onClick={() => setExpanded(expanded === item.id ? null : item.id)}>
              <span className="text-sm font-mono text-gray-500 w-6 text-center">
                {TASK_ICONS[item.task_type] || '✦'}
              </span>
              <p className="flex-1 text-sm text-gray-300 truncate">{item.original_prompt}</p>
              <span className={`text-sm font-mono font-bold flex-shrink-0 ${scoreColor(item.score)}`}>
                {item.score.toFixed(1)}
              </span>
              <svg className={`w-4 h-4 text-gray-500 transition-transform flex-shrink-0
                               ${expanded === item.id ? 'rotate-180' : ''}`}
                   fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {/* Expanded */}
            {expanded === item.id && (
              <div className="border-t border-forge-border p-3 flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Original</p>
                    <p className="text-xs text-gray-400 leading-relaxed">{item.original_prompt}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Optimized</p>
                    <p className="text-xs text-gray-300 leading-relaxed">{item.optimized_prompt}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-gray-600 font-mono">
                    {new Date(item.timestamp).toLocaleString()}
                  </span>
                  <div className="flex gap-2">
                    <button onClick={() => onReuse(item.original_prompt)}
                      className="text-xs px-3 py-1 rounded-lg bg-forge-accent/20 text-forge-accent
                                 border border-forge-accent/30 hover:bg-forge-accent/30 transition-all">
                      Reuse
                    </button>
                    <button onClick={() => onDelete(item.id)}
                      className="text-xs px-3 py-1 rounded-lg bg-red-500/10 text-red-400
                                 border border-red-500/20 hover:bg-red-500/20 transition-all">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
