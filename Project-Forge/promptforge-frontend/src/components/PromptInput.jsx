import { useState } from 'react';

const TASK_TYPES = [
  { value: 'general',          label: 'General',          icon: '✦' },
  { value: 'coding',           label: 'Coding',           icon: '</>' },
  { value: 'research',         label: 'Research',         icon: '⊕' },
  { value: 'summarization',    label: 'Summarization',    icon: '≡' },
  { value: 'creative_writing', label: 'Creative Writing', icon: '✧' },
];

const TEMPLATES = {
  general:          'Help me understand how [topic] works.',
  coding:           'Write a [language] function that [does what]. It should handle [edge cases] and return [output format].',
  research:         'Provide a comprehensive overview of [topic], including [specific aspects].',
  summarization:    'Summarize the following text, focusing on [key themes]: [paste text here]',
  creative_writing: 'Write a [genre] story about [character/setting] where [plot element].',
};

export default function PromptInput({ onOptimize, isLoading }) {
  const [prompt, setPrompt]     = useState('');
  const [taskType, setTaskType] = useState('general');

  const handleSubmit = () => {
    if (prompt.trim().length < 5 || isLoading) return;
    onOptimize(prompt.trim(), taskType);
  };

  const applyTemplate = () => {
    setPrompt(TEMPLATES[taskType] || '');
  };

  const charCount = prompt.length;
  const isOverLimit = charCount > 4000;

  return (
    <div className="card p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="label">Your Prompt</span>
        <button
          onClick={applyTemplate}
          className="text-xs text-forge-accent hover:text-forge-glow transition-colors font-mono"
        >
          + Use template
        </button>
      </div>

      {/* Task Type Selector */}
      <div className="flex flex-wrap gap-2">
        {TASK_TYPES.map(t => (
          <button
            key={t.value}
            onClick={() => setTaskType(t.value)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-display font-semibold
                        border transition-all duration-150
                        ${taskType === t.value
                          ? 'bg-forge-accent/20 border-forge-accent text-forge-glow shadow-glow-sm'
                          : 'bg-forge-surface border-forge-border text-gray-400 hover:border-forge-accent/50'}`}
          >
            <span className="font-mono">{t.icon}</span> {t.label}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <div className="relative">
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={e => { if (e.ctrlKey && e.key === 'Enter') handleSubmit(); }}
          placeholder="Enter your prompt here... (Ctrl+Enter to optimize)"
          rows={7}
          className={`w-full bg-forge-surface border rounded-xl p-4 text-sm font-body text-gray-200
                      placeholder-gray-600 resize-none outline-none transition-all duration-200
                      focus:border-forge-accent focus:shadow-glow-sm
                      ${isOverLimit ? 'border-forge-red' : 'border-forge-border'}`}
        />
        <span className={`absolute bottom-3 right-3 text-xs font-mono
                          ${isOverLimit ? 'text-forge-red' : 'text-gray-600'}`}>
          {charCount}/4000
        </span>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={isLoading || prompt.trim().length < 5 || isOverLimit}
        className="btn-primary flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="60" strokeDashoffset="20"/>
            </svg>
            Optimizing…
          </>
        ) : (
          <>
            <span className="text-lg">⚡</span> Optimize Prompt
          </>
        )}
      </button>
    </div>
  );
}
