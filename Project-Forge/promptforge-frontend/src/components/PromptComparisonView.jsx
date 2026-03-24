export default function PromptComparisonView({ original, optimized }) {
  if (!original || !optimized) return null;

  const originalWords = original.split(/\s+/).length;
  const optimizedWords = optimized.split(/\s+/).length;
  const wordDiff = optimizedWords - originalWords;

  return (
    <div className="card p-6 flex flex-col gap-4 animate-fade-up">
      <div className="flex items-center justify-between">
        <span className="label">Side-by-Side Comparison</span>
        <span className={`text-xs font-mono px-2.5 py-1 rounded-lg border
                          ${wordDiff > 0
                            ? 'text-forge-emerald border-forge-emerald/30 bg-forge-emerald/10'
                            : 'text-gray-400 border-forge-border'}`}>
          {wordDiff > 0 ? `+${wordDiff}` : wordDiff} words
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Original */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-forge-red"></div>
            <span className="text-xs font-display font-semibold text-gray-400 uppercase tracking-wider">
              Original — {originalWords} words
            </span>
          </div>
          <div className="bg-forge-surface border border-forge-red/20 rounded-xl p-4 h-full min-h-[140px]">
            <p className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap">{original}</p>
          </div>
        </div>

        {/* Optimized */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-forge-emerald"></div>
            <span className="text-xs font-display font-semibold text-gray-400 uppercase tracking-wider">
              Optimized — {optimizedWords} words
            </span>
          </div>
          <div className="bg-forge-surface border border-forge-emerald/20 rounded-xl p-4 h-full min-h-[140px]">
            <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">{optimized}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
