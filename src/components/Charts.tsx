import React from 'react';

interface TrendPoint {
  label: string;
  value: number;
}

interface StudentProgressChartProps {
  title: string;
  unit: string;
  points: TrendPoint[];
  lowerIsBetter?: boolean;
  accentColor?: string;
}

export const StudentProgressChart: React.FC<StudentProgressChartProps> = ({
  title,
  unit,
  points,
  lowerIsBetter = false,
  accentColor = '#166534',
}) => {
  if (points.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="text-sm font-semibold text-slate-900">{title}</div>
        <div className="mt-4 text-xs text-slate-500">No term records logged yet.</div>
      </div>
    );
  }

  const width = 340;
  const height = 150;
  const padL = 40;
  const padR = 20;
  const padT = 20;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const vals = points.map((p) => p.value);
  const rawMin = Math.min(...vals);
  const rawMax = Math.max(...vals);
  const spread = rawMax - rawMin || 1;
  const minVal = rawMin - spread * 0.15;
  const maxVal = rawMax + spread * 0.15;

  const coords = points.map((p, idx) => {
    const x =
      points.length === 1
        ? padL + innerW / 2
        : padL + (idx / (points.length - 1)) * innerW;
    const norm = (p.value - minVal) / (maxVal - minVal || 1);
    const y = padT + innerH - norm * innerH;
    return { ...p, x, y };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const firstVal = points[0].value;
  const lastVal = points[points.length - 1].value;
  const diff = Number((lastVal - firstVal).toFixed(2));
  const improved = lowerIsBetter ? diff < 0 : diff > 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-baseline justify-between gap-2">
        <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
        <div className="font-mono text-xs tabular-nums text-slate-600">
          Latest: <strong className="text-slate-900">{lastVal}</strong> {unit}
          {points.length > 1 && diff !== 0 && (
            <span className={`ml-2 ${improved ? 'text-emerald-700' : 'text-amber-700'}`}>
              ({diff > 0 ? `+${diff}` : diff} {unit})
            </span>
          )}
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="mt-2 w-full h-auto" role="img" aria-label={`${title} progress chart`}>
        {/* Horizontal reference lines */}
        {[0, 0.5, 1].map((t) => {
          const y = padT + innerH * t;
          const labelVal = (maxVal - t * (maxVal - minVal)).toFixed(1);
          return (
            <g key={t}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
              <text x={padL - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="JetBrains Mono, monospace">
                {labelVal}
              </text>
            </g>
          );
        })}

        {coords.length > 1 && (
          <polyline
            fill="none"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polyline}
          />
        )}

        {coords.map((c, idx) => (
          <g key={idx}>
            <circle cx={c.x} cy={c.y} r="5" fill="#EAB308" stroke={accentColor} strokeWidth="2.5" />
            <text
              x={c.x}
              y={c.y - 10}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#0F172A"
              fontFamily="JetBrains Mono, monospace"
            >
              {c.value}
            </text>
            <text x={c.x} y={height - 8} textAnchor="middle" fontSize="10" fill="#475569">
              {c.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

interface BarDatum {
  label: string;
  value: number;
  count?: number;
}

interface GroupAverageChartProps {
  title: string;
  unit: string;
  data: BarDatum[];
  maxScale?: number;
}

export const GroupAverageChart: React.FC<GroupAverageChartProps> = ({
  title,
  unit,
  data,
  maxScale,
}) => {
  const peak = maxScale || Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-baseline justify-between gap-2 mb-3">
        <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
        <span className="text-xs text-slate-500">{unit}</span>
      </div>
      {data.length === 0 ? (
        <p className="text-xs text-slate-500">No group data available yet.</p>
      ) : (
        <div className="space-y-3">
          {data.map((item) => {
            const pct = Math.min(100, Math.max(4, (item.value / peak) * 100));
            return (
              <div key={item.label}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700 truncate pr-2">
                    {item.label}
                    {item.count !== undefined ? ` (${item.count})` : ''}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {item.value.toFixed(1)} {unit}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-800 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
