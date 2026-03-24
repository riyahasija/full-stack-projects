import { useEffect, useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

const DIMENSIONS = [
  { key: 'clarity',       label: 'Clarity',        desc: 'Unambiguous goal' },
  { key: 'specificity',   label: 'Specificity',     desc: 'Enough detail' },
  { key: 'context',       label: 'Context',         desc: 'Background info' },
  { key: 'constraints',   label: 'Constraints',     desc: 'Output boundaries' },
  { key: 'output_format', label: 'Output Format',   desc: 'Structure defined' },
];

function scoreColor(score) {
  if (score >= 8)   return '#10B981';  // emerald
  if (score >= 6)   return '#6C63FF';  // accent
  if (score >= 4)   return '#F59E0B';  // amber
  return '#EF4444';                    // red
}

function ScoreBar({ label, desc, value, delay }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value * 10), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm font-display font-semibold text-gray-200">{label}</span>
          <span className="ml-2 text-xs text-gray-500">{desc}</span>
        </div>
        <span className="text-sm font-mono font-semibold" style={{ color: scoreColor(value) }}>
          {value.toFixed(1)}
        </span>
      </div>
      <div className="score-bar">
        <div
          className="score-fill"
          style={{ width: `${width}%`, backgroundColor: scoreColor(value) }}
        />
      </div>
    </div>
  );
}

export default function PromptScoreDisplay({ score }) {
  const radarData = DIMENSIONS.map(d => ({
    subject: d.label,
    value: score[d.key],
    fullMark: 10,
  }));

  const grade = score.overall >= 9 ? 'S' : score.overall >= 8 ? 'A' : score.overall >= 6 ? 'B' : score.overall >= 4 ? 'C' : 'D';
  const gradeColor = scoreColor(score.overall);

  return (
    <div className="card p-6 flex flex-col gap-6 animate-fade-up">
      <span className="label">Prompt Quality Score</span>

      {/* Overall score hero */}
      <div className="flex items-center gap-6">
        <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl border-2"
             style={{ borderColor: gradeColor, boxShadow: `0 0 20px ${gradeColor}40` }}>
          <span className="text-3xl font-display font-bold" style={{ color: gradeColor }}>{grade}</span>
        </div>
        <div>
          <div className="text-4xl font-display font-bold text-white">
            {score.overall.toFixed(1)}
            <span className="text-lg text-gray-500 font-body">/10</span>
          </div>
          <div className="text-sm text-gray-400 mt-0.5">
            {score.overall >= 8 ? 'Excellent prompt quality' :
             score.overall >= 6 ? 'Good, minor improvements possible' :
             score.overall >= 4 ? 'Needs improvement' : 'Significant rewrite needed'}
          </div>
        </div>
      </div>

      {/* Radar chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
            <PolarGrid stroke="#1E1E2E" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B7280', fontSize: 11, fontFamily: 'DM Sans' }} />
            <Tooltip
              contentStyle={{ background: '#16161F', border: '1px solid #1E1E2E', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: '#E2E2F0' }}
            />
            <Radar dataKey="value" stroke="#6C63FF" fill="#6C63FF" fillOpacity={0.25} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Individual bars */}
      <div className="flex flex-col gap-3">
        {DIMENSIONS.map((d, i) => (
          <ScoreBar
            key={d.key}
            label={d.label}
            desc={d.desc}
            value={score[d.key]}
            delay={i * 80}
          />
        ))}
      </div>
    </div>
  );
}
