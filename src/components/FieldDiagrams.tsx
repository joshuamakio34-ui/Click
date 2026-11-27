import React from 'react';
import { FieldDiagramType } from '../types';

interface FieldDiagramProps {
  type: FieldDiagramType;
  className?: string;
}

export const FieldDiagramSVG: React.FC<FieldDiagramProps> = ({ type, className = '' }) => {
  const wrapClass = `w-full h-auto rounded-xl border border-emerald-900/20 bg-emerald-950 shadow-inner ${className}`;

  switch (type) {
    case 'football':
      return (
        <svg viewBox="0 0 720 460" className={wrapClass} role="img" aria-label="Football pitch diagram with measurements">
          <rect width="720" height="460" fill="#14532D" />
          {/* Grass stripes */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={60 + i * 75} y="45" width="37.5" height="360" fill="#166534" opacity="0.5" />
          ))}
          {/* Outer pitch */}
          <rect x="60" y="45" width="600" height="360" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Halfway line & centre circle */}
          <line x1="360" y1="45" x2="360" y2="405" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="360" cy="225" r="55" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="360" cy="225" r="3.5" fill="#FFFFFF" />
          {/* Left penalty & goal area */}
          <rect x="60" y="105" width="99" height="240" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <rect x="60" y="170" width="33" height="110" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="126" cy="225" r="3" fill="#FFFFFF" />
          <path d="M 159 183 A 55 55 0 0 1 159 267" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          {/* Right penalty & goal area */}
          <rect x="561" y="105" width="99" height="240" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <rect x="627" y="170" width="33" height="110" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="594" cy="225" r="3" fill="#FFFFFF" />
          <path d="M 561 183 A 55 55 0 0 0 561 267" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          {/* Corner arcs */}
          <path d="M 60 57 A 12 12 0 0 0 72 45" fill="none" stroke="#FACC15" strokeWidth="2" />
          <path d="M 648 45 A 12 12 0 0 0 660 57" fill="none" stroke="#FACC15" strokeWidth="2" />
          <path d="M 60 393 A 12 12 0 0 1 72 405" fill="none" stroke="#FACC15" strokeWidth="2" />
          <path d="M 648 405 A 12 12 0 0 1 660 393" fill="none" stroke="#FACC15" strokeWidth="2" />
          {/* Goals */}
          <rect x="46" y="203" width="14" height="44" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          <rect x="660" y="203" width="14" height="44" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          {/* Measurements */}
          <g fill="#FDE047" fontSize="13" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <line x1="60" y1="24" x2="660" y2="24" stroke="#FACC15" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="360" y="19">Length: 90m – 110m (JSS Standard: 90m)</text>
            <text x="28" y="225" transform="rotate(-90 28 225)">Width: 45m – 75m (60m)</text>
            <text x="360" y="298" fontSize="11">Centre Circle R = 9.15m</text>
            <text x="110" y="96" fontSize="11">16.5m Box</text>
            <text x="126" y="244" fontSize="10">11m Spot</text>
            <text x="610" y="96" fontSize="11">5.5m Goal Box</text>
            <text x="360" y="435" fontSize="12" fill="#ECFDF5">Goal Frame: 7.32m wide × 2.44m high · Corner Flag min 1.5m</text>
          </g>
        </svg>
      );

    case 'netball':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Netball court diagram with measurements">
          <rect width="720" height="440" fill="#14532D" />
          <rect x="70" y="65" width="580" height="290" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
          {/* Thirds lines */}
          <line x1="263.3" y1="65" x2="263.3" y2="355" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="456.6" y1="65" x2="456.6" y2="355" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Centre circle */}
          <circle cx="360" cy="210" r="14" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          {/* Goal circles */}
          <path d="M 70 117 A 93 93 0 0 1 70 303" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M 650 117 A 93 93 0 0 0 650 303" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Posts */}
          <circle cx="70" cy="210" r="5" fill="#FACC15" />
          <circle cx="650" cy="210" r="5" fill="#FACC15" />
          <g fill="#FDE047" fontSize="13" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="38">Total Length: 30.5m (Three 10.17m Thirds)</text>
            <text x="34" y="210" transform="rotate(-90 34 210)">Width: 15.25m</text>
            <text x="166" y="92" fontSize="11" fill="#ECFDF5">Goal Third (10.17m)</text>
            <text x="360" y="92" fontSize="11" fill="#ECFDF5">Centre Third (10.17m)</text>
            <text x="553" y="92" fontSize="11" fill="#ECFDF5">Goal Third (10.17m)</text>
            <text x="122" y="214" fontSize="11">R = 4.9m</text>
            <text x="360" y="242" fontSize="11">Ø 0.9m</text>
            <text x="360" y="395" fontSize="12" fill="#ECFDF5">Goal Post Height: 3.05m (10 ft) · Line width: 50mm</text>
          </g>
        </svg>
      );

    case 'volleyball':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Volleyball court diagram with measurements">
          <rect width="720" height="440" fill="#14532D" />
          {/* Free zone */}
          <rect x="65" y="55" width="590" height="320" fill="#166534" stroke="#86EFAC" strokeWidth="1" strokeDasharray="6 4" />
          {/* Playing court */}
          <rect x="120" y="95" width="480" height="240" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
          {/* Centre line & Net */}
          <line x1="360" y1="78" x2="360" y2="352" stroke="#FACC15" strokeWidth="4" />
          {/* Attack lines (3m from centre) */}
          <line x1="280" y1="95" x2="280" y2="335" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="440" y1="95" x2="440" y2="335" stroke="#FFFFFF" strokeWidth="2.2" />
          {/* Extension dashes */}
          <line x1="280" y1="78" x2="280" y2="95" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="440" y1="78" x2="440" y2="95" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 3" />
          <g fill="#FDE047" fontSize="13" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="34">Court Length: 18m (9m per half)</text>
            <text x="42" y="215" transform="rotate(-90 42 215)">Width: 9m</text>
            <text x="320" y="215" fontSize="11">3m Front Zone</text>
            <text x="400" y="215" fontSize="11">3m Front Zone</text>
            <text x="200" y="215" fontSize="11" fill="#ECFDF5">6m Back Zone</text>
            <text x="520" y="215" fontSize="11" fill="#ECFDF5">6m Back Zone</text>
            <text x="360" y="405" fontSize="12" fill="#ECFDF5">Net Height: 2.43m (Boys) · 2.24m (Girls) · Free Zone: min 3m</text>
          </g>
        </svg>
      );

    case 'basketball':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Basketball court diagram with measurements">
          <rect width="720" height="440" fill="#14532D" />
          <rect x="65" y="65" width="590" height="300" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
          {/* Half court */}
          <line x1="360" y1="65" x2="360" y2="365" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="360" cy="215" r="36" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          {/* Left Key & 3pt arc */}
          <rect x="65" y="166" width="122" height="98" fill="#166534" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="187" cy="215" r="36" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M 65 90 L 118 90 A 136 136 0 0 1 118 340 L 65 340" fill="none" stroke="#FACC15" strokeWidth="2.4" />
          <circle cx="96" cy="215" r="6" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          {/* Right Key & 3pt arc */}
          <rect x="533" y="166" width="122" height="98" fill="#166534" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="533" cy="215" r="36" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M 655 90 L 602 90 A 136 136 0 0 0 602 340 L 655 340" fill="none" stroke="#FACC15" strokeWidth="2.4" />
          <circle cx="624" cy="215" r="6" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          <g fill="#FDE047" fontSize="13" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="40">Length: 28m (FIBA Standard)</text>
            <text x="34" y="215" transform="rotate(-90 34 215)">Width: 15m</text>
            <text x="126" y="218" fontSize="11">Key: 5.8m × 4.9m</text>
            <text x="235" y="112" fontSize="11">3-Pt Arc R=6.75m</text>
            <text x="360" y="405" fontSize="12" fill="#ECFDF5">Rim Height: 3.05m · Centre Circle R: 1.80m · Free Throw Line: 5.80m</text>
          </g>
        </svg>
      );

    case 'handball':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Handball court diagram with measurements">
          <rect width="720" height="440" fill="#14532D" />
          <rect x="65" y="65" width="590" height="295" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="360" y1="65" x2="360" y2="360" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Left 6m & 9m arcs */}
          <path d="M 65 108 A 88 88 0 0 1 153 196 L 153 229 A 88 88 0 0 1 65 317" fill="#166534" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M 65 72 A 132 132 0 0 1 197 196 L 197 229 A 132 132 0 0 1 65 353" fill="none" stroke="#FACC15" strokeWidth="2" strokeDasharray="6 5" />
          <line x1="168" y1="204" x2="168" y2="221" stroke="#FACC15" strokeWidth="3" />
          <rect x="52" y="191" width="13" height="44" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          {/* Right 6m & 9m arcs */}
          <path d="M 655 108 A 88 88 0 0 0 567 196 L 567 229 A 88 88 0 0 0 655 317" fill="#166534" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M 655 72 A 132 132 0 0 0 523 196 L 523 229 A 132 132 0 0 0 655 353" fill="none" stroke="#FACC15" strokeWidth="2" strokeDasharray="6 5" />
          <line x1="552" y1="204" x2="552" y2="221" stroke="#FACC15" strokeWidth="3" />
          <rect x="655" y="191" width="13" height="44" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          <g fill="#FDE047" fontSize="13" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="40">Length: 40m</text>
            <text x="34" y="212" transform="rotate(-90 34 212)">Width: 20m</text>
            <text x="115" y="215" fontSize="11" fill="#ECFDF5">6m Goal Area</text>
            <text x="235" y="128" fontSize="11">9m Free-Throw</text>
            <text x="180" y="250" fontSize="10">7m Penalty</text>
            <text x="360" y="395" fontSize="12" fill="#ECFDF5">Goal Size: 3.0m wide × 2.0m high · 4m Goalkeeper Restraining Line</text>
          </g>
        </svg>
      );

    case 'rugby':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Rugby pitch diagram with measurements">
          <rect width="720" height="440" fill="#14532D" />
          <rect x="55" y="65" width="610" height="295" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Try lines (10m in-goal each side) */}
          <line x1="115" y1="65" x2="115" y2="360" stroke="#FACC15" strokeWidth="2.8" />
          <line x1="605" y1="65" x2="605" y2="360" stroke="#FACC15" strokeWidth="2.8" />
          {/* 22m lines */}
          <line x1="222" y1="65" x2="222" y2="360" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="498" y1="65" x2="498" y2="360" stroke="#FFFFFF" strokeWidth="2" />
          {/* Halfway & 10m dashed */}
          <line x1="360" y1="65" x2="360" y2="360" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="311" y1="65" x2="311" y2="360" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="409" y1="65" x2="409" y2="360" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 6" />
          {/* 5m try dashed */}
          <line x1="140" y1="65" x2="140" y2="360" stroke="#FFFFFF" strokeWidth="1.3" strokeDasharray="4 6" />
          <line x1="580" y1="65" x2="580" y2="360" stroke="#FFFFFF" strokeWidth="1.3" strokeDasharray="4 6" />
          {/* 5m and 15m touchline dashed */}
          <line x1="115" y1="88" x2="605" y2="88" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="5 7" />
          <line x1="115" y1="130" x2="605" y2="130" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="5 7" />
          <line x1="115" y1="337" x2="605" y2="337" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="5 7" />
          <line x1="115" y1="295" x2="605" y2="295" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="5 7" />
          {/* H-post markers */}
          <circle cx="115" cy="197" r="4" fill="#FACC15" />
          <circle cx="115" cy="228" r="4" fill="#FACC15" />
          <circle cx="605" cy="197" r="4" fill="#FACC15" />
          <circle cx="605" cy="228" r="4" fill="#FACC15" />
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="40">100m Try-to-Try (+ 10m–22m In-Goal Each End)</text>
            <text x="32" y="212" transform="rotate(-90 32 212)">Width: 70m</text>
            <text x="85" y="215" fontSize="10">In-Goal</text>
            <text x="635" y="215" fontSize="10">In-Goal</text>
            <text x="222" y="57" fontSize="11">22m</text>
            <text x="311" y="57" fontSize="11">10m</text>
            <text x="360" y="57" fontSize="11">50m</text>
            <text x="409" y="57" fontSize="11">10m</text>
            <text x="498" y="57" fontSize="11">22m</text>
            <text x="360" y="395" fontSize="12" fill="#ECFDF5">H-Posts: 5.6m apart · Crossbar height: 3.0m · 5m & 15m Lineout Lines</text>
          </g>
        </svg>
      );

    case 'hockey':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Field hockey pitch diagram with measurements">
          <rect width="720" height="440" fill="#14532D" />
          <rect x="65" y="65" width="590" height="295" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="360" y1="65" x2="360" y2="360" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="212" y1="65" x2="212" y2="360" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="508" y1="65" x2="508" y2="360" stroke="#FFFFFF" strokeWidth="2" />
          {/* Striking Circles D */}
          <path d="M 65 118 A 79 79 0 0 1 144 197 L 144 228 A 79 79 0 0 1 65 307" fill="#166534" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M 65 92 A 105 105 0 0 1 170 197 L 170 228 A 105 105 0 0 1 65 333" fill="none" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="106" cy="212.5" r="3" fill="#FACC15" />
          <rect x="52" y="197" width="13" height="31" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          <path d="M 655 118 A 79 79 0 0 0 576 197 L 576 228 A 79 79 0 0 0 655 307" fill="#166534" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M 655 92 A 105 105 0 0 0 550 197 L 550 228 A 105 105 0 0 0 655 333" fill="none" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="614" cy="212.5" r="3" fill="#FACC15" />
          <rect x="655" y="197" width="13" height="31" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="40">Length: 91.4m (100 yards)</text>
            <text x="34" y="212" transform="rotate(-90 34 212)">Width: 55m</text>
            <text x="212" y="57" fontSize="11">22.9m Line</text>
            <text x="508" y="57" fontSize="11">22.9m Line</text>
            <text x="115" y="155" fontSize="10">14.63m D</text>
            <text x="360" y="395" fontSize="12" fill="#ECFDF5">Goal: 3.66m × 2.14m · Penalty Stroke Spot: 6.40m · 5m Dashed Circle</text>
          </g>
        </svg>
      );

    case 'athletics':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="400m Athletics Track and Field diagram">
          <rect width="720" height="440" fill="#14532D" />
          {/* Outer track lanes */}
          <rect x="85" y="65" width="550" height="270" rx="135" ry="135" fill="#9A3412" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="103" y="83" width="514" height="234" rx="117" ry="117" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
          <rect x="121" y="101" width="478" height="198" rx="99" ry="99" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
          <rect x="139" y="119" width="442" height="162" rx="81" ry="81" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* 100m straight chute */}
          <line x1="220" y1="281" x2="220" y2="335" stroke="#FACC15" strokeWidth="2.5" />
          <line x1="500" y1="281" x2="500" y2="335" stroke="#FACC15" strokeWidth="3" />
          {/* Long jump pit inside infield */}
          <rect x="235" y="142" width="160" height="14" fill="#7C2D12" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="395" y="135" width="75" height="28" fill="#FDE68A" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Shot put circle */}
          <circle cx="290" cy="225" r="14" fill="#64748B" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M 304 225 L 410 185 A 110 110 0 0 1 410 265 Z" fill="none" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="4 4" />
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="38">400m Standard Oval Track (84.39m Straights + 36.5m Radius Bends)</text>
            <text x="360" y="362" fontSize="11">100m Home Straight · Finish Line at Right</text>
            <text x="360" y="128" fontSize="10" fill="#ECFDF5">Long Jump Runway (40m) & Sand Pit (9m × 2.75m)</text>
            <text x="360" y="255" fontSize="10" fill="#ECFDF5">Shot Put Circle (Ø 2.135m) & 34.92° Sector</text>
            <text x="360" y="405" fontSize="12" fill="#ECFDF5">6–8 Lanes @ 1.22m width · 30m Relay Takeover Zones</text>
          </g>
        </svg>
      );

    case 'tennis':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Lawn tennis court diagram">
          <rect width="720" height="440" fill="#14532D" />
          <rect x="85" y="75" width="550" height="260" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
          {/* Singles sidelines */}
          <line x1="85" y1="108" x2="635" y2="108" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="85" y1="302" x2="635" y2="302" stroke="#FFFFFF" strokeWidth="2.2" />
          {/* Net */}
          <line x1="360" y1="62" x2="360" y2="348" stroke="#FACC15" strokeWidth="3.5" />
          {/* Service lines */}
          <line x1="212" y1="108" x2="212" y2="302" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="508" y1="108" x2="508" y2="302" stroke="#FFFFFF" strokeWidth="2.2" />
          {/* Centre service line */}
          <line x1="212" y1="205" x2="508" y2="205" stroke="#FFFFFF" strokeWidth="2.2" />
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="42">Length: 23.77m (78 ft)</text>
            <text x="45" y="205" transform="rotate(-90 45 205)">Doubles: 10.97m · Singles: 8.23m</text>
            <text x="286" y="160" fontSize="11" fill="#ECFDF5">Service Box (6.40m)</text>
            <text x="434" y="255" fontSize="11" fill="#ECFDF5">Service Box (6.40m)</text>
            <text x="360" y="390" fontSize="12" fill="#ECFDF5">Tramlines: 1.37m each side · Net Height: 0.914m at center</text>
          </g>
        </svg>
      );

    case 'table_tennis':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Table tennis court and table dimensions">
          <rect width="720" height="440" fill="#14532D" />
          {/* Playing area */}
          <rect x="75" y="55" width="570" height="310" fill="#166534" stroke="#86EFAC" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Table */}
          <rect x="175" y="110" width="370" height="205" fill="#064E3B" stroke="#FFFFFF" strokeWidth="4" />
          {/* Centre line */}
          <line x1="175" y1="212.5" x2="545" y2="212.5" stroke="#FFFFFF" strokeWidth="1.8" />
          {/* Net */}
          <line x1="360" y1="92" x2="360" y2="333" stroke="#FACC15" strokeWidth="4" />
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="38">Min Room Area: 9m × 5m (Competition: 14m × 7m)</text>
            <text x="360" y="155" fontSize="13">Table Length: 2.74m · Width: 1.525m</text>
            <text x="360" y="275" fontSize="12" fill="#ECFDF5">Table Height: 0.76m · Net Height: 15.25cm</text>
            <text x="360" y="400" fontSize="12" fill="#ECFDF5">3mm White Centre Line divides halves for Doubles play</text>
          </g>
        </svg>
      );

    case 'badminton':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Badminton court diagram">
          <rect width="720" height="440" fill="#14532D" />
          <rect x="95" y="75" width="530" height="260" fill="#15803D" stroke="#FFFFFF" strokeWidth="3" />
          {/* Singles side tramlines */}
          <line x1="95" y1="96" x2="625" y2="96" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="95" y1="314" x2="625" y2="314" stroke="#FFFFFF" strokeWidth="2" />
          {/* Doubles back service lines */}
          <line x1="126" y1="75" x2="126" y2="335" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="594" y1="75" x2="594" y2="335" stroke="#FFFFFF" strokeWidth="2" />
          {/* Short service lines */}
          <line x1="282" y1="75" x2="282" y2="335" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="438" y1="75" x2="438" y2="335" stroke="#FFFFFF" strokeWidth="2.2" />
          {/* Net */}
          <line x1="360" y1="62" x2="360" y2="348" stroke="#FACC15" strokeWidth="3.5" />
          {/* Centre lines */}
          <line x1="95" y1="205" x2="282" y2="205" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="438" y1="205" x2="625" y2="205" stroke="#FFFFFF" strokeWidth="2" />
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="42">Length: 13.40m</text>
            <text x="45" y="205" transform="rotate(-90 45 205)">Doubles: 6.10m · Singles: 5.18m</text>
            <text x="321" y="209" fontSize="11">1.98m</text>
            <text x="399" y="209" fontSize="11">1.98m</text>
            <text x="360" y="390" fontSize="12" fill="#ECFDF5">Net Height: 1.55m at posts (1.524m center) · Back Gallery: 0.76m</text>
          </g>
        </svg>
      );

    case 'cricket':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Cricket oval and pitch diagram">
          <rect width="720" height="440" fill="#14532D" />
          {/* Outer Oval Boundary */}
          <ellipse cx="360" cy="215" rx="260" ry="165" fill="#15803D" stroke="#FACC15" strokeWidth="3" strokeDasharray="8 6" />
          {/* 30-yard inner circle */}
          <ellipse cx="360" cy="215" rx="145" ry="98" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="5 5" />
          {/* Central pitch */}
          <rect x="305" y="196" width="110" height="38" fill="#D97706" opacity="0.85" stroke="#FFFFFF" strokeWidth="2" />
          {/* Popping creases */}
          <line x1="322" y1="192" x2="322" y2="238" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="398" y1="192" x2="398" y2="238" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="315" cy="215" r="2.5" fill="#FFFFFF" />
          <circle cx="405" cy="215" r="2.5" fill="#FFFFFF" />
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="34">JSS Cricket Oval (Boundary Radius: 45m – 55m)</text>
            <text x="360" y="106" fontSize="11" fill="#ECFDF5">30-Yard Fielding Circle (27.43m)</text>
            <text x="360" y="182" fontSize="11">Pitch: 20.12m (22 yds) × 3.05m</text>
            <text x="360" y="408" fontSize="12" fill="#ECFDF5">Popping Crease: 1.22m in front of stumps · Stump height: 71.1cm</text>
          </g>
        </svg>
      );

    case 'swimming':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="25m Swimming Pool lane diagram">
          <rect width="720" height="440" fill="#14532D" />
          {/* Pool deck & water */}
          <rect x="65" y="65" width="590" height="290" fill="#0E7490" stroke="#FACC15" strokeWidth="4" />
          {/* 6 Lanes */}
          {[1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1="65" y1={65 + i * 48.3} x2="655" y2={65 + i * 48.3} stroke="#FDE047" strokeWidth="2" strokeDasharray="8 6" />
          ))}
          {/* Backstroke flags */}
          <line x1="183" y1="58" x2="183" y2="362" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 4" />
          <line x1="537" y1="58" x2="537" y2="362" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 4" />
          {/* Bottom T-lines */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const cy = 89 + i * 48.3;
            return (
              <g key={i} stroke="#0F172A" strokeWidth="3">
                <line x1="112" y1={cy} x2="608" y2={cy} />
                <line x1="112" y1={cy - 10} x2="112" y2={cy + 10} />
                <line x1="608" y1={cy - 10} x2="608" y2={cy + 10} />
              </g>
            );
          })}
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="40">Short Course Pool: 25.0m Length (6 Lanes @ 2.5m)</text>
            <text x="183" y="382" fontSize="11">5m Backstroke Flags</text>
            <text x="537" y="382" fontSize="11">5m Backstroke Flags</text>
            <text x="360" y="408" fontSize="12" fill="#ECFDF5">Pool Width: 15.0m · Bottom T-Mark: 2.0m from walls · Min Depth: 1.2m</text>
          </g>
        </svg>
      );

    case 'chess_draughts':
      return (
        <svg viewBox="0 0 720 440" className={wrapClass} role="img" aria-label="Chess and Draughts board and tournament table layout">
          <rect width="720" height="440" fill="#14532D" />
          {/* Board frame */}
          <rect x="200" y="55" width="320" height="320" fill="#78350F" stroke="#FACC15" strokeWidth="3" />
          {/* 8x8 Grid */}
          {Array.from({ length: 8 }).map((_, row) =>
            Array.from({ length: 8 }).map((__, col) => {
              const isLight = (row + col) % 2 === 0;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={216 + col * 36}
                  y={71 + row * 36}
                  width="36"
                  height="36"
                  fill={isLight ? '#FEF3C7' : '#166534'}
                />
              );
            })
          )}
          {/* Clock graphic on side */}
          <rect x="555" y="165" width="110" height="80" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
          <text x="610" y="198" fill="#FDE047" fontSize="13" fontFamily="JetBrains Mono, monospace" textAnchor="middle">25:00 | 25:00</text>
          <text x="610" y="225" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace" textAnchor="middle">Digital Clock</text>
          <g fill="#FDE047" fontSize="12" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            <text x="360" y="34">8×8 Tournament Board (50–55mm Squares · 45cm × 45cm)</text>
            <text x="115" y="210" fontSize="11" fill="#ECFDF5">Table Space:</text>
            <text x="115" y="230" fontSize="11" fill="#ECFDF5">1.2m × 0.8m</text>
            <text x="360" y="408" fontSize="12" fill="#ECFDF5">Chess: White square on player’s right (h1) · Draughts: Play on dark squares only</text>
          </g>
        </svg>
      );
  }
};
