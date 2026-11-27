import React, { useMemo, useState } from 'react';
import { Activity, Award, CheckCircle2, Medal, Save, TrendingUp, Trophy } from 'lucide-react';
import {
  FitnessRecord,
  SchoolSettings,
  SkillAssessment,
  Sport,
  Student,
  Team,
} from '../types';
import { GroupAverageChart, StudentProgressChart } from '../components/Charts';
import { D3FitnessTrendChart } from '../components/D3FitnessTrendChart';

interface SkillsFitnessPageProps {
  sports: Sport[];
  students: Student[];
  teams: Team[];
  settings: SchoolSettings;
  skillAssessments: SkillAssessment[];
  fitnessRecords: FitnessRecord[];
  onSaveSkillAssessment: (assessment: SkillAssessment) => void;
  onSaveFitnessRecord: (record: FitnessRecord) => void;
}

const TERMS: Array<'Term 1' | 'Term 2' | 'Term 3'> = ['Term 1', 'Term 2', 'Term 3'];

export const SkillsFitnessPage: React.FC<SkillsFitnessPageProps> = ({
  sports,
  students,
  teams,
  settings,
  skillAssessments,
  fitnessRecords,
  onSaveSkillAssessment,
  onSaveFitnessRecord,
}) => {
  const [activeTab, setActiveTab] = useState<'skills' | 'fitness' | 'trends' | 'leaderboard'>('fitness');
  const [trendMetric, setTrendMetric] = useState<
    'cooper12Min' | 'sprint100m' | 'beepTest' | 'pushUps' | 'sitUps' | 'flexibility'
  >('cooper12Min');
  const [lbMetric, setLbMetric] = useState<
    'cooper12Min' | 'pushUps' | 'sprint100m' | 'beepTest' | 'sitUps' | 'flexibility'
  >('cooper12Min');
  const [lbGender, setLbGender] = useState<'All' | 'Boys' | 'Girls'>('All');
  const [lbClass, setLbClass] = useState<string>('All');
  const [lbScope, setLbScope] = useState<'best' | 'term'>('best');

  // Shared student selector
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [selectedSportId, setSelectedSportId] = useState(sports[0]?.id || '');
  const [term, setTerm] = useState<'Term 1' | 'Term 2' | 'Term 3'>(settings.currentTerm);
  const [year, setYear] = useState<number>(settings.academicYear);

  // Skill Checklist state
  const selectedSport = sports.find((s) => s.id === selectedSportId) || sports[0];
  const existingSkill = skillAssessments.find(
    (a) =>
      a.studentId === selectedStudentId &&
      a.sportId === selectedSportId &&
      a.term === term &&
      a.year === year
  );

  const [ratings, setRatings] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    (selectedSport?.skills || []).forEach((sk) => {
      initial[sk] = existingSkill?.ratings[sk] ?? 3;
    });
    return initial;
  });
  const [skillNotes, setSkillNotes] = useState(existingSkill?.notes || '');
  const [skillSavedMsg, setSkillSavedMsg] = useState('');

  // Sync skill ratings when selection changes
  const handleSelectSkillContext = (
    nextStudentId: string,
    nextSportId: string,
    nextTerm: 'Term 1' | 'Term 2' | 'Term 3',
    nextYear: number
  ) => {
    const sp = sports.find((s) => s.id === nextSportId) || sports[0];
    const match = skillAssessments.find(
      (a) =>
        a.studentId === nextStudentId &&
        a.sportId === nextSportId &&
        a.term === nextTerm &&
        a.year === nextYear
    );
    const nextRatings: Record<string, number> = {};
    (sp?.skills || []).forEach((sk) => {
      nextRatings[sk] = match?.ratings[sk] ?? 3;
    });
    setRatings(nextRatings);
    setSkillNotes(match?.notes || '');
    setSkillSavedMsg('');
  };

  const saveSkills = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !selectedSport) return;
    onSaveSkillAssessment({
      id: existingSkill?.id || `sk-${Date.now()}`,
      studentId: selectedStudentId,
      sportId: selectedSport.id,
      term,
      year,
      date: new Date().toISOString().slice(0, 10),
      ratings,
      notes: skillNotes,
    });
    setSkillSavedMsg('Skill assessment saved locally.');
  };

  // Fitness form state
  const existingFitness = fitnessRecords.find(
    (f) => f.studentId === selectedStudentId && f.term === term && f.year === year
  );

  const [sprint100m, setSprint100m] = useState<string>(existingFitness?.sprint100m?.toString() || '');
  const [beepTest, setBeepTest] = useState<string>(existingFitness?.beepTest?.toString() || '');
  const [cooper12Min, setCooper12Min] = useState<string>(existingFitness?.cooper12Min?.toString() || '');
  const [pushUps, setPushUps] = useState<string>(existingFitness?.pushUps?.toString() || '');
  const [sitUps, setSitUps] = useState<string>(existingFitness?.sitUps?.toString() || '');
  const [flexibility, setFlexibility] = useState<string>(existingFitness?.flexibility?.toString() || '');
  const [fitnessSavedMsg, setFitnessSavedMsg] = useState('');

  const syncFitnessInputs = (
    nextStudentId: string,
    nextTerm: 'Term 1' | 'Term 2' | 'Term 3',
    nextYear: number
  ) => {
    const match = fitnessRecords.find(
      (f) => f.studentId === nextStudentId && f.term === nextTerm && f.year === nextYear
    );
    setSprint100m(match?.sprint100m?.toString() || '');
    setBeepTest(match?.beepTest?.toString() || '');
    setCooper12Min(match?.cooper12Min?.toString() || '');
    setPushUps(match?.pushUps?.toString() || '');
    setSitUps(match?.sitUps?.toString() || '');
    setFlexibility(match?.flexibility?.toString() || '');
    setFitnessSavedMsg('');
  };

  const saveFitness = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId) return;
    const numOrNull = (val: string) => {
      const n = Number(val);
      return val.trim() === '' || Number.isNaN(n) ? null : n;
    };
    onSaveFitnessRecord({
      id: existingFitness?.id || `fit-${Date.now()}`,
      studentId: selectedStudentId,
      term,
      year,
      date: new Date().toISOString().slice(0, 10),
      sprint100m: numOrNull(sprint100m),
      beepTest: numOrNull(beepTest),
      cooper12Min: numOrNull(cooper12Min),
      pushUps: numOrNull(pushUps),
      sitUps: numOrNull(sitUps),
      flexibility: numOrNull(flexibility),
    });
    setFitnessSavedMsg('Fitness record saved locally.');
  };

  // Student progress chart data
  const studentFitnessHistory = useMemo(() => {
    const order = { 'Term 1': 1, 'Term 2': 2, 'Term 3': 3 };
    return fitnessRecords
      .filter((f) => f.studentId === selectedStudentId)
      .sort((a, b) => (a.year !== b.year ? a.year - b.year : order[a.term] - order[b.term]));
  }, [fitnessRecords, selectedStudentId]);

  // Group Averages (Class vs Team)
  const [groupMode, setGroupMode] = useState<'class' | 'team'>('class');
  const [avgMetric, setAvgMetric] = useState<
    'beepTest' | 'cooper12Min' | 'sprint100m' | 'pushUps' | 'sitUps' | 'flexibility'
  >('beepTest');

  const metricMeta: Record<
    typeof avgMetric,
    { label: string; unit: string; max?: number }
  > = {
    beepTest: { label: 'Beep Test Average', unit: 'lvl', max: 12 },
    cooper12Min: { label: '12-Min Cooper Run Average', unit: 'm', max: 3200 },
    sprint100m: { label: '100m Sprint Average', unit: 'sec', max: 18 },
    pushUps: { label: 'Push-Ups Average', unit: 'reps', max: 45 },
    sitUps: { label: 'Sit-Ups Average', unit: 'reps', max: 50 },
    flexibility: { label: 'Sit & Reach Flexibility Average', unit: 'cm', max: 40 },
  };

  const groupAverageBars = useMemo(() => {
    const studentMap = new Map(students.map((s) => [s.id, s]));
    const latestByStudent = new Map<string, FitnessRecord>();
    const order = { 'Term 1': 1, 'Term 2': 2, 'Term 3': 3 };

    fitnessRecords.forEach((rec) => {
      const prev = latestByStudent.get(rec.studentId);
      if (
        !prev ||
        rec.year > prev.year ||
        (rec.year === prev.year && order[rec.term] >= order[prev.term])
      ) {
        latestByStudent.set(rec.studentId, rec);
      }
    });

    if (groupMode === 'class') {
      const buckets = new Map<string, number[]>();
      latestByStudent.forEach((rec, stuId) => {
        const st = studentMap.get(stuId);
        const val = rec[avgMetric];
        if (!st || val === null) return;
        const arr = buckets.get(st.studentClass) || [];
        arr.push(val);
        buckets.set(st.studentClass, arr);
      });
      return Array.from(buckets.entries())
        .map(([label, arr]) => ({
          label,
          value: arr.reduce((a, b) => a + b, 0) / arr.length,
          count: arr.length,
        }))
        .sort((a, b) => a.label.localeCompare(b.label));
    } else {
      return teams
        .map((team) => {
          const vals = team.players
            .map((p) => latestByStudent.get(p.studentId)?.[avgMetric] ?? null)
            .filter((v): v is number => v !== null);
          if (vals.length === 0) return null;
          return {
            label: team.name,
            value: vals.reduce((a, b) => a + b, 0) / vals.length,
            count: vals.length,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);
    }
  }, [fitnessRecords, students, teams, groupMode, avgMetric]);

  // Skill average across student's assessments
  const studentSkillAssessments = skillAssessments.filter(
    (s) => s.studentId === selectedStudentId
  );

  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  const classOptions = useMemo(
    () => Array.from(new Set(students.map((s) => s.studentClass))).sort(),
    [students]
  );

  const leaderboardConfig: Record<
    typeof lbMetric,
    { label: string; unit: string; lowerIsBetter: boolean; description: string }
  > = {
    cooper12Min: {
      label: '12-Min Cooper Run',
      unit: 'm',
      lowerIsBetter: false,
      description: 'Ranked by farthest distance covered in 12 minutes',
    },
    pushUps: {
      label: 'Push-Ups (1 min)',
      unit: 'reps',
      lowerIsBetter: false,
      description: 'Ranked by highest repetitions in 60 seconds',
    },
    sprint100m: {
      label: '100m Sprint',
      unit: 'sec',
      lowerIsBetter: true,
      description: 'Ranked by fastest sprint time (lowest seconds)',
    },
    beepTest: {
      label: 'Beep Test',
      unit: 'lvl',
      lowerIsBetter: false,
      description: 'Ranked by highest shuttle level achieved',
    },
    sitUps: {
      label: 'Sit-Ups (1 min)',
      unit: 'reps',
      lowerIsBetter: false,
      description: 'Ranked by highest sit-up repetitions in 60 seconds',
    },
    flexibility: {
      label: 'Sit & Reach Flexibility',
      unit: 'cm',
      lowerIsBetter: false,
      description: 'Ranked by farthest sit-and-reach measurement',
    },
  };

  const leaderboardEntries = useMemo(() => {
    const cfg = leaderboardConfig[lbMetric];
    const studentMap = new Map(students.map((s) => [s.id, s]));
    const bestByStudent = new Map<
      string,
      { value: number; termLabel: string; date: string }
    >();

    fitnessRecords.forEach((rec) => {
      if (lbScope === 'term' && (rec.term !== term || rec.year !== year)) return;
      const st = studentMap.get(rec.studentId);
      if (!st) return;
      if (lbGender !== 'All' && st.gender !== lbGender) return;
      if (lbClass !== 'All' && st.studentClass !== lbClass) return;

      const val = rec[lbMetric];
      if (val === null) return;

      const prev = bestByStudent.get(rec.studentId);
      const isBetter =
        !prev || (cfg.lowerIsBetter ? val < prev.value : val > prev.value);

      if (isBetter) {
        bestByStudent.set(rec.studentId, {
          value: val,
          termLabel: `${rec.term} ${rec.year}`,
          date: rec.date,
        });
      }
    });

    const rows = Array.from(bestByStudent.entries())
      .map(([studentId, info]) => {
        const student = studentMap.get(studentId)!;
        return {
          student,
          value: info.value,
          termLabel: info.termLabel,
          date: info.date,
        };
      })
      .sort((a, b) =>
        cfg.lowerIsBetter ? a.value - b.value : b.value - a.value
      );

    // Assign standard competition ranking (ties share rank)
    let currentRank = 1;
    return rows.map((row, idx) => {
      if (idx > 0 && row.value !== rows[idx - 1].value) {
        currentRank = idx + 1;
      }
      return { ...row, rank: currentRank };
    });
  }, [fitnessRecords, students, lbMetric, lbGender, lbClass, lbScope, term, year]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Skills & Termly Fitness Tracking</h2>
          <p className="text-sm text-slate-600">
            Rate sport skills (1–5), log termly fitness tests, and inspect student & group progress charts.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('fitness')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'fitness'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            Fitness Tests & Charts
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
              activeTab === 'trends'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <TrendingUp className={`h-3.5 w-3.5 ${activeTab === 'trends' ? 'text-amber-300' : 'text-emerald-800'}`} />
            Trends
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'skills'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            Sport Skill Checklist (1–5)
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
              activeTab === 'leaderboard'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Trophy className={`h-3.5 w-3.5 ${activeTab === 'leaderboard' ? 'text-amber-300' : 'text-amber-600'}`} />
            Leaderboard
          </button>
        </div>
      </div>

      {/* Context Selector Bar (shown for Fitness entry and Skill Checklist) */}
      {(activeTab === 'fitness' || activeTab === 'skills') && (
      <div className="rounded-2xl border border-slate-200 bg-white p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className={activeTab === 'skills' ? '' : 'lg:col-span-2'}>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Student Athlete</label>
          <select
            value={selectedStudentId}
            onChange={(e) => {
              const id = e.target.value;
              setSelectedStudentId(id);
              syncFitnessInputs(id, term, year);
              handleSelectSkillContext(id, selectedSportId, term, year);
            }}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
          >
            {students.map((st) => (
              <option key={st.id} value={st.id}>
                {st.name} ({st.studentClass})
              </option>
            ))}
          </select>
        </div>

        {activeTab === 'skills' && (
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Sport</label>
            <select
              value={selectedSportId}
              onChange={(e) => {
                const spId = e.target.value;
                setSelectedSportId(spId);
                handleSelectSkillContext(selectedStudentId, spId, term, year);
              }}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
            >
              {sports.map((sp) => (
                <option key={sp.id} value={sp.id}>
                  {sp.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Term</label>
          <select
            value={term}
            onChange={(e) => {
              const t = e.target.value as 'Term 1' | 'Term 2' | 'Term 3';
              setTerm(t);
              syncFitnessInputs(selectedStudentId, t, year);
              handleSelectSkillContext(selectedStudentId, selectedSportId, t, year);
            }}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
          >
            {TERMS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Year</label>
          <input
            type="number"
            value={year}
            onChange={(e) => {
              const y = Number(e.target.value) || 2026;
              setYear(y);
              syncFitnessInputs(selectedStudentId, term, y);
              handleSelectSkillContext(selectedStudentId, selectedSportId, term, y);
            }}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm font-mono"
          />
        </div>
      </div>
      )}

      {activeTab === 'fitness' && (
        <div className="space-y-6">
          {/* Fitness Entry Form */}
          <form
            onSubmit={saveFitness}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-800" />
                Record Fitness Test — {selectedStudent?.name || 'Select Student'} ({term} {year})
              </h3>
              {fitnessSavedMsg && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  {fitnessSavedMsg}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">100m Sprint (sec)</label>
                <input
                  type="number"
                  step="0.1"
                  value={sprint100m}
                  onChange={(e) => setSprint100m(e.target.value)}
                  placeholder="e.g., 13.2"
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Beep Test (level)</label>
                <input
                  type="number"
                  step="0.1"
                  value={beepTest}
                  onChange={(e) => setBeepTest(e.target.value)}
                  placeholder="e.g., 7.8"
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">12-Min Run (m)</label>
                <input
                  type="number"
                  step="10"
                  value={cooper12Min}
                  onChange={(e) => setCooper12Min(e.target.value)}
                  placeholder="e.g., 2450"
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Push-Ups (1 min)</label>
                <input
                  type="number"
                  value={pushUps}
                  onChange={(e) => setPushUps(e.target.value)}
                  placeholder="e.g., 28"
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Sit-Ups (1 min)</label>
                <input
                  type="number"
                  value={sitUps}
                  onChange={(e) => setSitUps(e.target.value)}
                  placeholder="e.g., 35"
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Flexibility (cm)</label>
                <input
                  type="number"
                  step="0.5"
                  value={flexibility}
                  onChange={(e) => setFlexibility(e.target.value)}
                  placeholder="e.g., 26"
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[46px] rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-300" />
                Save Termly Fitness Record
              </button>
            </div>
          </form>

          {/* Student Progress Charts */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-3">
              Student Progress Charts — {selectedStudent?.name || 'Athlete'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <StudentProgressChart
                title="100m Sprint"
                unit="s"
                lowerIsBetter
                points={studentFitnessHistory
                  .filter((r) => r.sprint100m !== null)
                  .map((r) => ({ label: `${r.term} ${r.year}`, value: r.sprint100m as number }))}
              />
              <StudentProgressChart
                title="Beep Test"
                unit="lvl"
                points={studentFitnessHistory
                  .filter((r) => r.beepTest !== null)
                  .map((r) => ({ label: `${r.term} ${r.year}`, value: r.beepTest as number }))}
              />
              <StudentProgressChart
                title="12-Minute Run"
                unit="m"
                points={studentFitnessHistory
                  .filter((r) => r.cooper12Min !== null)
                  .map((r) => ({ label: `${r.term} ${r.year}`, value: r.cooper12Min as number }))}
              />
              <StudentProgressChart
                title="Push-Ups"
                unit="reps"
                points={studentFitnessHistory
                  .filter((r) => r.pushUps !== null)
                  .map((r) => ({ label: `${r.term} ${r.year}`, value: r.pushUps as number }))}
              />
              <StudentProgressChart
                title="Sit-Ups"
                unit="reps"
                points={studentFitnessHistory
                  .filter((r) => r.sitUps !== null)
                  .map((r) => ({ label: `${r.term} ${r.year}`, value: r.sitUps as number }))}
              />
              <StudentProgressChart
                title="Sit & Reach Flexibility"
                unit="cm"
                points={studentFitnessHistory
                  .filter((r) => r.flexibility !== null)
                  .map((r) => ({ label: `${r.term} ${r.year}`, value: r.flexibility as number }))}
              />
            </div>
          </div>

          {/* Class & Team Average Comparison */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Class & Team Fitness Averages
                </h3>
                <p className="text-xs text-slate-500">
                  Latest recorded termly scores averaged across classes or school teams.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setGroupMode('class')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      groupMode === 'class' ? 'bg-white text-emerald-950 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    By Class
                  </button>
                  <button
                    type="button"
                    onClick={() => setGroupMode('team')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      groupMode === 'team' ? 'bg-white text-emerald-950 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    By Team
                  </button>
                </div>

                <select
                  value={avgMetric}
                  onChange={(e) => setAvgMetric(e.target.value as typeof avgMetric)}
                  className="min-h-[38px] rounded-xl border border-slate-300 px-3 text-xs font-semibold bg-white"
                >
                  <option value="beepTest">Beep Test</option>
                  <option value="cooper12Min">12-Min Run</option>
                  <option value="sprint100m">100m Sprint</option>
                  <option value="pushUps">Push-Ups</option>
                  <option value="sitUps">Sit-Ups</option>
                  <option value="flexibility">Flexibility</option>
                </select>
              </div>
            </div>

            <GroupAverageChart
              title={`${groupMode === 'class' ? 'Class' : 'Team'} — ${metricMeta[avgMetric].label}`}
              unit={metricMeta[avgMetric].unit}
              maxScale={metricMeta[avgMetric].max}
              data={groupAverageBars}
            />
          </div>
        </div>
      )}

      {activeTab === 'skills' && (
        /* Skill Checklist (1-5) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={saveSkills}
            className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-600" />
                  {selectedSport?.name} Skill Checklist (1–5)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  1 = Needs Support · 3 = Competent · 5 = Team Captain Standard
                </p>
              </div>
              {skillSavedMsg && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  {skillSavedMsg}
                </span>
              )}
            </div>

            <div className="divide-y divide-slate-100">
              {(selectedSport?.skills || []).map((skill) => {
                const currentVal = ratings[skill] ?? 3;
                return (
                  <div
                    key={skill}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="text-sm font-semibold text-slate-900">{skill}</div>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((score) => (
                        <button
                          key={score}
                          type="button"
                          onClick={() => setRatings((prev) => ({ ...prev, [skill]: score }))}
                          className={`min-h-[44px] min-w-[44px] rounded-xl font-mono text-sm font-bold transition-colors cursor-pointer ${
                            currentVal === score
                              ? 'bg-emerald-900 text-amber-300 ring-2 ring-amber-400'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {score}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Coach Observation Notes
              </label>
              <textarea
                rows={2}
                value={skillNotes}
                onChange={(e) => setSkillNotes(e.target.value)}
                placeholder="Strengths and areas to practice..."
                className="w-full rounded-xl border border-slate-300 p-3 text-sm"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[46px] rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-300" />
                Save Skill Ratings
              </button>
            </div>
          </form>

          {/* Student Skill History */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Recorded Assessments — {selectedStudent?.name}
            </h3>
            {studentSkillAssessments.length === 0 ? (
              <p className="text-sm text-slate-500">
                No skill assessments logged yet for this student.
              </p>
            ) : (
              <div className="space-y-3">
                {studentSkillAssessments.map((ass) => {
                  const sp = sports.find((s) => s.id === ass.sportId);
                  const values = Object.values(ass.ratings);
                  const avg = values.length
                    ? values.reduce((a, b) => a + b, 0) / values.length
                    : 0;
                  return (
                    <div key={ass.id} className="rounded-xl border border-slate-200 p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900">
                          {sp?.name || ass.sportId} · {ass.term} {ass.year}
                        </div>
                        <div className="font-mono text-xs font-bold text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded-lg">
                          Avg {avg.toFixed(1)} / 5
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-slate-700">
                        {Object.entries(ass.ratings).map(([k, v]) => (
                          <div key={k} className="flex justify-between">
                            <span className="truncate pr-1">{k}</span>
                            <span className="font-mono font-semibold text-slate-900">{v}/5</span>
                          </div>
                        ))}
                      </div>
                      {ass.notes && (
                        <div className="text-xs text-slate-600 pt-1 border-t border-slate-100">
                          {ass.notes}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <div className="space-y-5">
          {/* Metric Selector & Filters */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-amber-600" />
                  {leaderboardConfig[lbMetric].label} Leaderboard
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {leaderboardConfig[lbMetric].description}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start">
                <button
                  type="button"
                  onClick={() => setLbScope('best')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    lbScope === 'best' ? 'bg-white text-emerald-950 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  All-Time Personal Best
                </button>
                <button
                  type="button"
                  onClick={() => setLbScope('term')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    lbScope === 'term' ? 'bg-white text-emerald-950 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {term} {year}
                </button>
              </div>
            </div>

            {/* Fitness Event Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  'cooper12Min',
                  'pushUps',
                  'sprint100m',
                  'beepTest',
                  'sitUps',
                  'flexibility',
                ] as const
              ).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLbMetric(key)}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lbMetric === key
                      ? 'bg-emerald-900 text-amber-300'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {leaderboardConfig[key].label}
                </button>
              ))}
            </div>

            {/* Secondary Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 border-t border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Gender</label>
                <select
                  value={lbGender}
                  onChange={(e) => setLbGender(e.target.value as 'All' | 'Boys' | 'Girls')}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
                >
                  <option value="All">All Students</option>
                  <option value="Boys">Boys Only</option>
                  <option value="Girls">Girls Only</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Class</label>
                <select
                  value={lbClass}
                  onChange={(e) => setLbClass(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
                >
                  <option value="All">All Classes</option>
                  {classOptions.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>

              {lbScope === 'term' && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Term</label>
                    <select
                      value={term}
                      onChange={(e) => setTerm(e.target.value as 'Term 1' | 'Term 2' | 'Term 3')}
                      className="w-full min-h-[42px] rounded-xl border border-slate-300 px-2.5 text-sm bg-white"
                    >
                      {TERMS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Year</label>
                    <input
                      type="number"
                      value={year}
                      onChange={(e) => setYear(Number(e.target.value) || 2026)}
                      className="w-full min-h-[42px] rounded-xl border border-slate-300 px-2.5 text-sm font-mono"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Top 3 Podium Cards */}
          {leaderboardEntries.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {leaderboardEntries.slice(0, 3).map((entry) => {
                const isFirst = entry.rank === 1;
                return (
                  <div
                    key={entry.student.id}
                    className={`rounded-2xl border p-5 flex flex-col justify-between gap-3 ${
                      isFirst
                        ? 'border-amber-300 bg-emerald-950 text-white'
                        : 'border-slate-200 bg-white text-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div
                          className={`text-xs font-semibold flex items-center gap-1.5 ${
                            isFirst ? 'text-amber-300' : 'text-emerald-800'
                          }`}
                        >
                          <Medal className="h-4 w-4" />
                          Rank #{entry.rank}
                        </div>
                        <div className="text-lg font-bold mt-1">{entry.student.name}</div>
                        <div
                          className={`text-xs mt-0.5 ${
                            isFirst ? 'text-emerald-200' : 'text-slate-500'
                          }`}
                        >
                          {entry.student.studentClass} · {entry.student.gender}
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <div
                          className={`text-2xl font-bold ${
                            isFirst ? 'text-amber-300' : 'text-emerald-900'
                          }`}
                        >
                          {entry.value}
                        </div>
                        <div
                          className={`text-xs ${
                            isFirst ? 'text-emerald-200' : 'text-slate-500'
                          }`}
                        >
                          {leaderboardConfig[lbMetric].unit}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`text-xs pt-2 border-t flex items-center justify-between ${
                        isFirst
                          ? 'border-emerald-800 text-emerald-200'
                          : 'border-slate-100 text-slate-500'
                      }`}
                    >
                      <span>{entry.termLabel}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedStudentId(entry.student.id);
                          syncFitnessInputs(entry.student.id, term, year);
                          setActiveTab('fitness');
                        }}
                        className={`font-semibold hover:underline cursor-pointer ${
                          isFirst ? 'text-amber-300' : 'text-emerald-800'
                        }`}
                      >
                        View Progress
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Full Rankings Table */}
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            {leaderboardEntries.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No recorded results for {leaderboardConfig[lbMetric].label} under the current filters.
              </div>
            ) : (
              <>
                {/* Mobile View */}
                <div className="divide-y divide-slate-100 md:hidden">
                  {leaderboardEntries.map((entry) => (
                    <div
                      key={entry.student.id}
                      className="p-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`h-9 w-9 rounded-xl font-mono text-sm font-bold flex items-center justify-center shrink-0 ${
                            entry.rank === 1
                              ? 'bg-amber-400 text-emerald-950'
                              : entry.rank <= 3
                              ? 'bg-emerald-900 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {entry.rank}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-900 truncate">
                            {entry.student.name}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {entry.student.studentClass} · {entry.termLabel}
                          </div>
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <div className="text-base font-bold text-emerald-900">
                          {entry.value} {leaderboardConfig[lbMetric].unit}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4 w-20">Rank</th>
                        <th className="py-3 px-4">Student Name</th>
                        <th className="py-3 px-4">Adm No.</th>
                        <th className="py-3 px-4">Class</th>
                        <th className="py-3 px-4">Gender</th>
                        <th className="py-3 px-4">Term Recorded</th>
                        <th className="py-3 px-4 text-right">
                          Best ({leaderboardConfig[lbMetric].unit})
                        </th>
                        <th className="py-3 px-4 text-right">Progress</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {leaderboardEntries.map((entry) => (
                        <tr key={entry.student.id} className="hover:bg-emerald-50/40 transition-colors">
                          <td className="py-3 px-4 font-mono tabular-nums font-bold">
                            <span
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs ${
                                entry.rank === 1
                                  ? 'bg-amber-400 text-emerald-950'
                                  : entry.rank <= 3
                                  ? 'bg-emerald-900 text-white'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {entry.rank}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-900">
                            {entry.student.name}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-600">
                            {entry.student.admissionNo}
                          </td>
                          <td className="py-3 px-4 text-slate-700">{entry.student.studentClass}</td>
                          <td className="py-3 px-4 text-slate-700">{entry.student.gender}</td>
                          <td className="py-3 px-4 text-xs text-slate-600">{entry.termLabel}</td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-emerald-900">
                            {entry.value} {leaderboardConfig[lbMetric].unit}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedStudentId(entry.student.id);
                                syncFitnessInputs(entry.student.id, term, year);
                                setActiveTab('fitness');
                              }}
                              className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
                            >
                              View Charts
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === 'trends' && (
        <div className="space-y-5">
          {/* Student & Fitness Metric Controls */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-5">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Student Athlete
                </label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedStudentId(id);
                    syncFitnessInputs(id, term, year);
                    handleSelectSkillContext(id, selectedSportId, term, year);
                  }}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
                >
                  {students.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} ({st.studentClass})
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-7 text-xs text-slate-600">
                Select a fitness test below to inspect {selectedStudent?.name || 'the student'}&apos;s D3 progress line chart across their most recent four recorded terms.
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  'cooper12Min',
                  'sprint100m',
                  'beepTest',
                  'pushUps',
                  'sitUps',
                  'flexibility',
                ] as const
              ).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTrendMetric(key)}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    trendMetric === key
                      ? 'bg-emerald-900 text-amber-300'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {leaderboardConfig[key].label}
                </button>
              ))}
            </div>
          </div>

          <D3FitnessTrendChart
            studentName={selectedStudent?.name || 'Selected Student'}
            metricLabel={leaderboardConfig[trendMetric].label}
            unit={leaderboardConfig[trendMetric].unit}
            lowerIsBetter={leaderboardConfig[trendMetric].lowerIsBetter}
            points={studentFitnessHistory
              .filter((r) => r[trendMetric] !== null)
              .slice(-4)
              .map((r) => ({
                termLabel: `${r.term} ${r.year}`,
                date: r.date,
                value: r[trendMetric] as number,
              }))}
          />
        </div>
      )}
    </div>
  );
};
