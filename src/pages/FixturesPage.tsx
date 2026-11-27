import React, { useState } from 'react';
import {
  Calendar,
  Edit3,
  ExternalLink,
  MapPin,
  Plus,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { Fixture, FixtureStatus, Sport, Team } from '../types';

interface FixturesPageProps {
  fixtures: Fixture[];
  sports: Sport[];
  allSports: Sport[];
  teams: Team[];
  onSaveFixture: (fixture: Fixture) => void;
  onDeleteFixture: (id: string) => void;
}

export const FixturesPage: React.FC<FixturesPageProps> = ({
  fixtures,
  sports,
  allSports,
  teams,
  onSaveFixture,
  onDeleteFixture,
}) => {
  const [tab, setTab] = useState<'upcoming' | 'history' | 'all'>('all');
  const [sportFilter, setSportFilter] = useState('All');
  const [editingFixture, setEditingFixture] = useState<Fixture | null>(null);

  const sportMap = new Map(allSports.map((s) => [s.id, s]));
  const teamMap = new Map(teams.map((t) => [t.id, t]));

  const filtered = fixtures
    .filter((f) => {
      const matchSport = sportFilter === 'All' || f.sportId === sportFilter;
      const matchTab =
        tab === 'all' ||
        (tab === 'upcoming' && f.status === 'Upcoming') ||
        (tab === 'history' && f.status === 'Completed');
      return matchSport && matchTab;
    })
    .sort((a, b) => (tab === 'history' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  const completed = fixtures.filter((f) => f.status === 'Completed');
  const wins = completed.filter((f) => (f.homeScore ?? 0) > (f.opponentScore ?? 0)).length;
  const draws = completed.filter((f) => (f.homeScore ?? 0) === (f.opponentScore ?? 0)).length;
  const losses = completed.filter((f) => (f.homeScore ?? 0) < (f.opponentScore ?? 0)).length;

  const openNew = () => {
    const defaultSport = sports[0]?.id || 'football';
    const defaultTeam = teams.find((t) => t.sportId === defaultSport)?.id || teams[0]?.id || '';
    setEditingFixture({
      id: `fix-${Date.now()}`,
      title: 'Sub-County JSS League',
      sportId: defaultSport,
      teamId: defaultTeam,
      date: new Date().toISOString().slice(0, 10),
      time: '14:30',
      opponent: '',
      venue: '',
      mapsUrl: '',
      status: 'Upcoming',
      homeScore: null,
      opponentScore: null,
      notes: '',
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Fixtures & Results History</h2>
          <p className="text-sm text-slate-600">
            Schedule matches and tournaments with Google Maps venue links and record final scores.
          </p>
        </div>

        <button
          onClick={openNew}
          className="min-h-[46px] rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap self-start"
        >
          <Plus className="h-4 w-4 text-amber-300" />
          Add Fixture
        </button>
      </div>

      {/* Results Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-xs text-slate-500">Matches Played</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-0.5">
            {completed.length}
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
          <div className="text-xs text-emerald-800 font-medium">Wins</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-950 mt-0.5">
            {wins}
          </div>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
          <div className="text-xs text-amber-800 font-medium">Draws</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-amber-950 mt-0.5">
            {draws}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <div className="text-xs text-slate-500">Losses</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-0.5">
            {losses}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start">
          {(['all', 'upcoming', 'history'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                tab === t ? 'bg-white text-emerald-950 shadow-sm' : 'text-slate-600'
              }`}
            >
              {t === 'history' ? 'Results History' : t === 'upcoming' ? 'Upcoming' : 'All Fixtures'}
            </button>
          ))}
        </div>

        <select
          value={sportFilter}
          onChange={(e) => setSportFilter(e.target.value)}
          className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 text-sm sm:w-56"
        >
          <option value="All">All Sports</option>
          {sports.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Fixtures List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No fixtures found in this view.
          </div>
        ) : (
          filtered.map((fix) => {
            const sport = sportMap.get(fix.sportId);
            const team = teamMap.get(fix.teamId);
            const isDone = fix.status === 'Completed' && fix.homeScore !== null && fix.opponentScore !== null;
            const won = isDone && (fix.homeScore as number) > (fix.opponentScore as number);
            const draw = isDone && (fix.homeScore as number) === (fix.opponentScore as number);

            return (
              <div
                key={fix.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-medium text-emerald-800">
                    {sport?.name || fix.sportId} · {fix.title} · {fix.status}
                  </div>
                  <div className="text-base sm:text-lg font-bold text-slate-900">
                    {team?.name || 'School Squad'} vs {fix.opponent}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 font-mono tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {fix.date} · {fix.time}
                    </span>
                    <span className="inline-flex items-center gap-1 font-sans">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {fix.venue}
                    </span>
                  </div>
                  {fix.notes && (
                    <p className="text-xs text-slate-500 pt-1">{fix.notes}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {isDone ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-center min-w-[96px]">
                      <div className="font-mono text-lg font-bold tabular-nums text-slate-900">
                        {fix.homeScore} - {fix.opponentScore}
                      </div>
                      <div
                        className={`text-[11px] font-bold ${
                          won ? 'text-emerald-700' : draw ? 'text-amber-700' : 'text-red-700'
                        }`}
                      >
                        {won ? 'Victory' : draw ? 'Draw' : 'Loss'}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setEditingFixture({ ...fix, status: 'Completed' })}
                      className="min-h-[42px] rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs font-semibold text-emerald-950 hover:bg-emerald-100 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trophy className="h-3.5 w-3.5 text-amber-600" />
                      Enter Score
                    </button>
                  )}

                  {fix.mapsUrl && (
                    <a
                      href={fix.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-emerald-800" />
                      Google Maps
                    </a>
                  )}

                  <button
                    onClick={() => setEditingFixture({ ...fix })}
                    className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                    aria-label="Edit fixture"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDeleteFixture(fix.id)}
                    className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    aria-label="Delete fixture"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {editingFixture && (
        <FixtureModal
          fixture={editingFixture}
          sports={sports}
          teams={teams}
          onClose={() => setEditingFixture(null)}
          onSave={(updated) => {
            onSaveFixture(updated);
            setEditingFixture(null);
          }}
        />
      )}
    </div>
  );
};

interface FixtureModalProps {
  fixture: Fixture;
  sports: Sport[];
  teams: Team[];
  onClose: () => void;
  onSave: (fixture: Fixture) => void;
}

const FixtureModal: React.FC<FixtureModalProps> = ({
  fixture,
  sports,
  teams,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<Fixture>(fixture);

  const sportTeams = teams.filter((t) => t.sportId === form.sportId);

  const buildMapsSearchLink = () => {
    if (!form.venue.trim()) return;
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      form.venue.trim()
    )}`;
    setForm((prev) => ({ ...prev, mapsUrl: url }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.opponent.trim() || !form.venue.trim()) return;
    const finalMapsUrl =
      form.mapsUrl.trim() ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(form.venue.trim())}`;
    onSave({ ...form, mapsUrl: finalMapsUrl });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between bg-emerald-950 px-5 py-4 text-white">
          <h3 className="text-base font-bold">
            {fixture.opponent ? 'Edit Fixture / Match Result' : 'Schedule Match / Tournament'}
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Competition / Tournament Name
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Sub-County JSS Games"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Sport</label>
              <select
                value={form.sportId}
                onChange={(e) => {
                  const spId = e.target.value;
                  const firstTeam = teams.find((t) => t.sportId === spId)?.id || '';
                  setForm({ ...form, sportId: spId, teamId: firstTeam });
                }}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                {sports.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Our School Team</label>
              <select
                value={form.teamId}
                onChange={(e) => setForm({ ...form, teamId: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                <option value="">-- Select Team --</option>
                {(sportTeams.length > 0 ? sportTeams : teams).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Opponent School</label>
              <input
                type="text"
                value={form.opponent}
                onChange={(e) => setForm({ ...form, opponent: e.target.value })}
                placeholder="e.g., Thika Road JSS"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Match Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as FixtureStatus })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                <option value="Upcoming">Upcoming</option>
                <option value="Completed">Completed</option>
                <option value="Postponed">Postponed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Match Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kick-Off Time</label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Venue Name</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  placeholder="e.g., Ruiru Municipal Stadium"
                  className="flex-1 min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={buildMapsSearchLink}
                  className="min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-emerald-900 hover:bg-slate-100 whitespace-nowrap cursor-pointer"
                >
                  Auto Maps Link
                </button>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Google Maps URL</label>
              <input
                type="url"
                value={form.mapsUrl}
                onChange={(e) => setForm({ ...form, mapsUrl: e.target.value })}
                placeholder="https://www.google.com/maps/..."
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-xs font-mono"
              />
            </div>

            {form.status === 'Completed' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Our Score</label>
                  <input
                    type="number"
                    min={0}
                    value={form.homeScore ?? ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        homeScore: e.target.value === '' ? null : Number(e.target.value),
                      })
                    }
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Opponent Score</label>
                  <input
                    type="number"
                    min={0}
                    value={form.opponentScore ?? ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        opponentScore: e.target.value === '' ? null : Number(e.target.value),
                      })
                    }
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm font-mono"
                  />
                </div>
              </>
            )}

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Notes / Scorers / Travel Info</label>
              <textarea
                rows={2}
                value={form.notes || ''}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-slate-300 p-3 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800 cursor-pointer"
            >
              Save Fixture
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
