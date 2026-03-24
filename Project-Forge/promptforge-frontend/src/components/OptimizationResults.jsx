import { useState } from 'react';

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy}
      className="text-xs font-mono px-2.5 py-1 rounded-lg border border-forge-border
                 text-gray-400 hover:text-forge-accent hover:border-forge-accent transition-all">
      {copied ? '✓ Copied' : 'Copy'}
    </button>
  );
}

export default function OptimizationResults({ result }) {
  if (!result) return null;

  return (
    <div className="flex flex-col gap-5 animate-fade-up">

      {/* Optimized Prompt */}
      <div className="card p-6 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="label">Optimized Prompt</span>
          <CopyButton text={result.optimized_prompt} />
        </div>
        <div className="bg-forge-surface rounded-xl p-4 border border-forge-accent/20">
          <p className="text-sm font-body text-gray-200 leading-relaxed whitespace-pre-wrap">
            {result.optimized_prompt}
          </p>
        </div>
      </div>

      {/* Analysis */}
      <div className="card p-6 flex flex-col gap-3">
        <span className="label">Analysis</span>
        <p className="text-sm text-gray-300 leading-relaxed">{result.analysis}</p>
      </div>

      {/* Improvements */}
      <div className="card p-6 flex flex-col gap-3">
        <span className="label">What Was Improved</span>
        <ul className="flex flex-col gap-2">
          {result.improvements.map((imp, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
              <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-forge-accent/20 border border-forge-accent/40
                               text-forge-accent text-xs flex items-center justify-center font-mono font-bold">
                {i + 1}
              </span>
              {imp}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
