import React, { useState } from 'react';
import { Crown, Edit3, Plus, Printer, Trash2, Users, X } from 'lucide-react';
import { Sport, Student, Team, TeamPlayer, UserAccount } from '../types';

interface TeamsPageProps {
  teams: Team[];
  sports: Sport[];
  allSports: Sport[];
  students: Student[];
  users: UserAccount[];
  currentUser: UserAccount;
  onSaveTeam: (team: Team) => void;
  onDeleteTeam: (id: string) => void;
  onPrintTeamSheet: (team: Team) => void;
}

export const TeamsPage: React.FC<TeamsPageProps> = ({
  teams,
  sports,
  allSports,
  students,
  users,
  currentUser,
  onSaveTeam,
  onDeleteTeam,
  onPrintTeamSheet,
}) => {
  const [sportFilter, setSportFilter] = useState('All');
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);

  const sportMap = new Map(allSports.map((s) => [s.id, s]));
  const studentMap = new Map(students.map((s) => [s.id, s]));
  const userMap = new Map(users.map((u) => [u.id, u]));

  const filteredTeams = teams.filter(
    (t) => sportFilter === 'All' || t.sportId === sportFilter
  );

  const openNewTeam = () => {
    const defaultSport = sports[0]?.id || 'football';
    setEditingTeam({
      id: `team-${Date.now()}`,
      name: '',
      sportId: defaultSport,
      ageGroup: 'U15',
      gender: 'Boys',
      coachId: currentUser.id,
      captainId: '',
      players: [],
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">School Teams & Squads</h2>
          <p className="text-sm text-slate-600">
            Organize squads by sport, age group, and gender. Assign positions, captains, and print official team sheets.
          </p>
        </div>

        <button
          onClick={openNewTeam}
          className="min-h-[46px] rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap self-start"
        >
          <Plus className="h-4 w-4 text-amber-300" />
          Create Team
        </button>
      </div>

      {/* Sport Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSportFilter('All')}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            sportFilter === 'All'
              ? 'bg-emerald-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          All Teams ({teams.length})
        </button>
        {sports.map((sp) => (
          <button
            key={sp.id}
            onClick={() => setSportFilter(sp.id)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              sportFilter === sp.id
                ? 'bg-emerald-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {sp.name}
          </button>
        ))}
      </div>

      {/* Teams Grid */}
      {filteredTeams.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No teams created for this sport yet. Click &ldquo;Create Team&rdquo; to build a squad.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredTeams.map((team) => {
            const sport = sportMap.get(team.sportId);
            const coach = userMap.get(team.coachId);
            const captain = studentMap.get(team.captainId);

            return (
              <div
                key={team.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-emerald-800">
                        {sport?.name || team.sportId} · {team.ageGroup} · {team.gender}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mt-0.5">{team.name}</h3>
                      <div className="text-xs text-slate-600 mt-1">
                        Coach: <span className="font-medium text-slate-800">{coach?.name || 'Assigned Staff'}</span>
                        {captain && (
                          <span>
                            {' · '}Captain: <span className="font-semibold text-amber-800">{captain.name}</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="font-mono text-xs tabular-nums font-bold text-emerald-950 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1 shrink-0">
                      {team.players.length} Players
                    </div>
                  </div>

                  {/* Squad Preview */}
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    {team.players.length === 0 ? (
                      <p className="text-xs text-slate-500">No players assigned yet.</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                        {team.players.map((tp) => {
                          const st = studentMap.get(tp.studentId);
                          const isCap = tp.studentId === team.captainId;
                          return (
                            <div
                              key={tp.studentId}
                              className="flex items-center justify-between gap-2 py-1 border-b border-slate-50"
                            >
                              <span className="font-medium text-slate-900 truncate flex items-center gap-1">
                                {isCap && <Crown className="h-3.5 w-3.5 text-amber-500 shrink-0" />}
                                {st?.name || 'Student'}
                              </span>
                              <span className="text-slate-500 font-mono shrink-0">
                                {tp.position.split('(')[0].trim()}
                                {tp.jerseyNo ? ` #${tp.jerseyNo}` : ''}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <button
                    onClick={() => onPrintTeamSheet(team)}
                    className="min-h-[44px] rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-emerald-950 hover:bg-amber-300 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="h-4 w-4" />
                    Print Team Sheet
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingTeam(JSON.parse(JSON.stringify(team)))}
                      className="min-h-[44px] rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit Squad
                    </button>
                    <button
                      onClick={() => onDeleteTeam(team.id)}
                      className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-red-50 hover:text-red-700 hover:border-red-200 cursor-pointer"
                      aria-label={`Delete ${team.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Team Builder Modal */}
      {editingTeam && (
        <TeamBuilderModal
          team={editingTeam}
          sports={sports}
          students={students}
          users={users}
          onClose={() => setEditingTeam(null)}
          onSave={(updated) => {
            onSaveTeam(updated);
            setEditingTeam(null);
          }}
        />
      )}
    </div>
  );
};

interface TeamBuilderModalProps {
  team: Team;
  sports: Sport[];
  students: Student[];
  users: UserAccount[];
  onClose: () => void;
  onSave: (team: Team) => void;
}

const TeamBuilderModal: React.FC<TeamBuilderModalProps> = ({
  team,
  sports,
  students,
  users,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<Team>(team);
  const [playerSearch, setPlayerSearch] = useState('');

  const selectedSport = sports.find((s) => s.id === form.sportId) || sports[0];
  const positions = selectedSport?.positions || ['Player'];

  const selectedIds = new Set(form.players.map((p) => p.studentId));

  const eligibleStudents = students.filter((st) => {
    const matchGender = form.gender === 'Mixed' || st.gender === form.gender;
    const q = playerSearch.toLowerCase().trim();
    const matchQuery =
      !q ||
      st.name.toLowerCase().includes(q) ||
      st.admissionNo.toLowerCase().includes(q) ||
      st.studentClass.toLowerCase().includes(q);
    return matchGender && matchQuery;
  });

  const togglePlayer = (studentId: string) => {
    setForm((prev) => {
      if (selectedIds.has(studentId)) {
        const nextPlayers = prev.players.filter((p) => p.studentId !== studentId);
        return {
          ...prev,
          players: nextPlayers,
          captainId: prev.captainId === studentId ? '' : prev.captainId,
        };
      }
      return {
        ...prev,
        players: [...prev.players, { studentId, position: positions[0] || 'Player', jerseyNo: '' }],
      };
    });
  };

  const updatePlayer = (studentId: string, patch: Partial<TeamPlayer>) => {
    setForm((prev) => ({
      ...prev,
      players: prev.players.map((p) =>
        p.studentId === studentId ? { ...p, ...patch } : p
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName =
      form.name.trim() ||
      `${form.ageGroup} ${form.gender} ${selectedSport?.name || ''}`.trim();
    onSave({ ...form, name: finalName });
  };

  const studentMap = new Map(students.map((s) => [s.id, s]));

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between bg-emerald-950 px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-amber-300" />
            <h3 className="text-base font-bold">
              {team.name ? `Edit Squad: ${team.name}` : 'Create School Team'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Team Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., U15 Boys Football"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Sport</label>
              <select
                value={form.sportId}
                onChange={(e) => setForm({ ...form, sportId: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                {sports.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Age Group</label>
                <select
                  value={form.ageGroup}
                  onChange={(e) => setForm({ ...form, ageGroup: e.target.value as Team['ageGroup'] })}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-2.5 text-sm bg-white"
                >
                  <option value="U13">U13</option>
                  <option value="U15">U15</option>
                  <option value="Open JSS">Open JSS</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value as Team['gender'] })}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-2.5 text-sm bg-white"
                >
                  <option value="Boys">Boys</option>
                  <option value="Girls">Girls</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Coach</label>
              <select
                value={form.coachId}
                onChange={(e) => setForm({ ...form, coachId: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role === 'admin' ? 'Sports Teacher' : 'Coach'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Team Captain</label>
              <select
                value={form.captainId}
                onChange={(e) => setForm({ ...form, captainId: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                <option value="">-- Select Captain --</option>
                {form.players.map((p) => {
                  const st = studentMap.get(p.studentId);
                  return (
                    <option key={p.studentId} value={p.studentId}>
                      {st?.name || p.studentId}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* Two-pane Player Picker & Position Assignment */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 border-t border-slate-100 pt-4">
            {/* Available Students */}
            <div className="lg:col-span-5 space-y-2">
              <div className="text-xs font-bold text-slate-800">
                Choose Players ({eligibleStudents.length} eligible)
              </div>
              <input
                type="text"
                value={playerSearch}
                onChange={(e) => setPlayerSearch(e.target.value)}
                placeholder="Filter student name or class..."
                className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 text-xs"
              />
              <div className="max-h-64 overflow-y-auto rounded-xl border border-slate-200 divide-y divide-slate-100">
                {eligibleStudents.map((st) => {
                  const isIn = selectedIds.has(st.id);
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => togglePlayer(st.id)}
                      className={`w-full px-3 py-2.5 text-left text-xs flex items-center justify-between gap-2 cursor-pointer ${
                        isIn ? 'bg-emerald-50 text-emerald-950 font-semibold' : 'hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <div>
                        <div>{st.name}</div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          {st.admissionNo} · {st.studentClass}
                        </div>
                      </div>
                      <span className={isIn ? 'text-emerald-800' : 'text-slate-400'}>
                        {isIn ? 'Selected' : '+ Add'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Squad & Positions */}
            <div className="lg:col-span-7 space-y-2">
              <div className="text-xs font-bold text-slate-800">
                Selected Squad ({form.players.length}) — Assign Positions & Jersey #
              </div>
              <div className="max-h-72 overflow-y-auto rounded-xl border border-slate-200 divide-y divide-slate-100">
                {form.players.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">
                    Tap students on the left to add them to this squad.
                  </div>
                ) : (
                  form.players.map((tp) => {
                    const st = studentMap.get(tp.studentId);
                    const isCap = form.captainId === tp.studentId;
                    return (
                      <div key={tp.studentId} className="p-2.5 flex flex-wrap items-center gap-2 text-xs">
                        <div className="min-w-[140px] flex-1 font-semibold text-slate-900">
                          {st?.name || 'Student'}
                        </div>
                        <select
                          value={tp.position}
                          onChange={(e) => updatePlayer(tp.studentId, { position: e.target.value })}
                          className="min-h-[36px] rounded-lg border border-slate-300 px-2 bg-white text-xs"
                        >
                          {positions.map((pos) => (
                            <option key={pos} value={pos}>
                              {pos}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={tp.jerseyNo || ''}
                          onChange={(e) => updatePlayer(tp.studentId, { jerseyNo: e.target.value })}
                          placeholder="#"
                          className="w-14 min-h-[36px] rounded-lg border border-slate-300 px-2 text-center font-mono"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm({ ...form, captainId: isCap ? '' : tp.studentId })
                          }
                          className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                            isCap
                              ? 'border-amber-400 bg-amber-300 text-emerald-950'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                          title="Set as Captain"
                        >
                          {isCap ? 'Captain' : 'Make C'}
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePlayer(tp.studentId)}
                          className="min-h-[36px] px-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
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
              Save Team
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
