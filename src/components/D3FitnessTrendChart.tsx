import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';

export interface D3TrendPoint {
  termLabel: string;
  date: string;
  value: number;
}

interface D3FitnessTrendChartProps {
  studentName: string;
  metricLabel: string;
  unit: string;
  points: D3TrendPoint[];
  lowerIsBetter?: boolean;
}

export const D3FitnessTrendChart: React.FC<D3FitnessTrendChartProps> = ({
  studentName,
  metricLabel,
  unit,
  points,
  lowerIsBetter = false,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Keep only the last 4 terms in chronological order
  const lastFour = useMemo(() => points.slice(-4), [points]);

  const width = 680;
  const height = 290;
  const margin = { top: 28, right: 32, bottom: 44, left: 56 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const chartModel = useMemo(() => {
    if (lastFour.length === 0) return null;

    const xScale = d3
      .scalePoint<string>()
      .domain(lastFour.map((d) => d.termLabel))
      .range([0, innerW])
      .padding(0.25);

    const values = lastFour.map((d) => d.value);
    const minVal = d3.min(values) ?? 0;
    const maxVal = d3.max(values) ?? 10;
    const pad = (maxVal - minVal) * 0.2 || Math.max(1, Math.abs(maxVal) * 0.15);

    const yScale = d3
      .scaleLinear()
      .domain([Math.max(0, minVal - pad), maxVal + pad])
      .nice(5)
      .range([innerH, 0]);

    const lineGenerator = d3
      .line<D3TrendPoint>()
      .x((d) => xScale(d.termLabel) ?? 0)
      .y((d) => yScale(d.value))
      .curve(d3.curveMonotoneX);

    const areaGenerator = d3
      .area<D3TrendPoint>()
      .x((d) => xScale(d.termLabel) ?? 0)
      .y0(innerH)
      .y1((d) => yScale(d.value))
      .curve(d3.curveMonotoneX);

    const plotted = lastFour.map((pt, idx) => ({
      ...pt,
      idx,
      cx: xScale(pt.termLabel) ?? 0,
      cy: yScale(pt.value),
    }));

    return {
      xScale,
      yScale,
      linePath: lineGenerator(lastFour) || '',
      areaPath: areaGenerator(lastFour) || '',
      plotted,
    };
  }, [lastFour, innerW, innerH]);

  // Render D3 axes & gridlines via d3.select
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !chartModel) return;

    const root = d3.select(svg);
    const xAxisGroup = root.select<SVGGElement>('.d3-x-axis');
    const yAxisGroup = root.select<SVGGElement>('.d3-y-axis');
    const gridGroup = root.select<SVGGElement>('.d3-y-grid');

    const xAxis = d3.axisBottom(chartModel.xScale).tickSizeOuter(0);
    const yAxis = d3
      .axisLeft(chartModel.yScale)
      .ticks(5)
      .tickFormat((v) => `${v}`);

    const yGrid = d3
      .axisLeft(chartModel.yScale)
      .ticks(5)
      .tickSize(-innerW)
      .tickFormat(() => '');

    xAxisGroup
      .call(xAxis)
      .call((g) => g.select('.domain').attr('stroke', '#CBD5E1'))
      .call((g) => g.selectAll('.tick line').attr('stroke', '#CBD5E1'))
      .call((g) =>
        g
          .selectAll('.tick text')
          .attr('fill', '#334155')
          .attr('font-size', '12px')
          .attr('font-weight', '600')
          .attr('dy', '1em')
      );

    yAxisGroup
      .call(yAxis)
      .call((g) => g.select('.domain').remove())
      .call((g) => g.selectAll('.tick line').remove())
      .call((g) =>
        g
          .selectAll('.tick text')
          .attr('fill', '#64748B')
          .attr('font-size', '11px')
          .attr('font-family', 'JetBrains Mono, monospace')
      );

    gridGroup
      .call(yGrid)
      .call((g) => g.select('.domain').remove())
      .call((g) =>
        g
          .selectAll('.tick line')
          .attr('stroke', '#E2E8F0')
          .attr('stroke-dasharray', '3,3')
      );
  }, [chartModel, innerW]);

  if (!chartModel || lastFour.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <div className="text-sm font-semibold text-slate-800">
          No {metricLabel} records found for {studentName}
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Log termly fitness test results in the Fitness Tests & Charts tab to see the 4-term D3 trend line.
        </p>
      </div>
    );
  }

  const first = lastFour[0];
  const latest = lastFour[lastFour.length - 1];
  const delta = Number((latest.value - first.value).toFixed(2));
  const improved = lowerIsBetter ? delta < 0 : delta > 0;
  const bestValue = lowerIsBetter
    ? Math.min(...lastFour.map((p) => p.value))
    : Math.max(...lastFour.map((p) => p.value));

  const activePoint =
    hoveredIdx !== null ? chartModel.plotted[hoveredIdx] : chartModel.plotted[chartModel.plotted.length - 1];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-base font-bold text-slate-900">
            {metricLabel} — Last {lastFour.length} {lastFour.length === 1 ? 'Term' : 'Terms'}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {studentName} · {lowerIsBetter ? 'Lower time is better' : 'Higher score is better'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums">
          <div>
            <span className="text-slate-500 font-sans">4-Term Best: </span>
            <strong className="text-emerald-900">
              {bestValue} {unit}
            </strong>
          </div>
          <div>
            <span className="text-slate-500 font-sans">Latest: </span>
            <strong className="text-slate-900">
              {latest.value} {unit}
            </strong>
          </div>
          {lastFour.length > 1 && (
            <div className={improved ? 'text-emerald-700 font-semibold' : delta === 0 ? 'text-slate-600' : 'text-amber-700 font-semibold'}>
              {delta > 0 ? `+${delta}` : delta} {unit} ({improved ? 'Improved' : delta === 0 ? 'Steady' : 'Declined'})
            </div>
          )}
        </div>
      </div>

      {/* D3 SVG Line Chart */}
      <div className="relative">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={`D3 line chart of ${metricLabel} for ${studentName} over last ${lastFour.length} terms`}
        >
          <defs>
            <linearGradient id="d3-emerald-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#166534" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#166534" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          <g transform={`translate(${margin.left}, ${margin.top})`}>
            <g className="d3-y-grid" />
            <g className="d3-y-axis" />
            <g className="d3-x-axis" transform={`translate(0, ${innerH})`} />

            {/* Subtle area fill */}
            {lastFour.length > 1 && (
              <path d={chartModel.areaPath} fill="url(#d3-emerald-area)" />
            )}

            {/* D3 Trend Line */}
            {lastFour.length > 1 && (
              <path
                d={chartModel.linePath}
                fill="none"
                stroke="#14532D"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Interactive Vertical Guide & Data Nodes */}
            {chartModel.plotted.map((pt) => {
              const isSelected = activePoint?.idx === pt.idx;
              return (
                <g
                  key={pt.termLabel}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(pt.idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setHoveredIdx(pt.idx)}
                >
                  {isSelected && (
                    <line
                      x1={pt.cx}
                      y1={0}
                      x2={pt.cx}
                      y2={innerH}
                      stroke="#CA8A04"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                  )}
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={isSelected ? 7 : 5.5}
                    fill="#FACC15"
                    stroke="#14532D"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pt.cx}
                    y={pt.cy - 13}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#0F172A"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {pt.value} {unit}
                  </text>
                  {/* Invisible larger tap target */}
                  <circle cx={pt.cx} cy={pt.cy} r="20" fill="transparent" />
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Selected Term Readout & 4-Term Breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-100">
        {chartModel.plotted.map((pt, idx) => {
          const prev = idx > 0 ? chartModel.plotted[idx - 1] : null;
          const stepDiff = prev ? Number((pt.value - prev.value).toFixed(2)) : null;
          const stepImproved =
            stepDiff !== null && (lowerIsBetter ? stepDiff < 0 : stepDiff > 0);
          const isActive = activePoint?.idx === pt.idx;

          return (
            <button
              key={pt.termLabel}
              type="button"
              onClick={() => setHoveredIdx(pt.idx)}
              className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-emerald-800 bg-emerald-50/70'
                  : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
              }`}
            >
              <div className="text-xs font-semibold text-slate-600">{pt.termLabel}</div>
              <div className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                {pt.value} {unit}
              </div>
              <div className="text-[11px] font-mono tabular-nums mt-0.5 text-slate-500">
                {stepDiff === null ? (
                  <span>Baseline · {pt.date}</span>
                ) : (
                  <span className={stepImproved ? 'text-emerald-700 font-semibold' : 'text-amber-700'}>
                    {stepDiff > 0 ? `+${stepDiff}` : stepDiff} {unit} vs prev
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
