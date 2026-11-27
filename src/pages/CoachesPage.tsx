import React, { useState } from 'react';
import {
  Check,
  Copy,
  Edit3,
  KeyRound,
  Plus,
  RefreshCw,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { Sport, UserAccount } from '../types';
import { generateCoachUsername, generatePassword } from '../utils/storage';

interface CoachesPageProps {
  users: UserAccount[];
  sports: Sport[];
  onSaveUser: (user: UserAccount) => void;
  onDeleteUser: (id: string) => void;
}

export const CoachesPage: React.FC<CoachesPageProps> = ({
  users,
  sports,
  onSaveUser,
  onDeleteUser,
}) => {
  const [editingCoach, setEditingCoach] = useState<UserAccount | null>(null);
  const [credentialBanner, setCredentialBanner] = useState<{
    name: string;
    username: string;
    password: string;
    action: string;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const coaches = users.filter((u) => u.role === 'coach');
  const sportMap = new Map(sports.map((s) => [s.id, s]));

  const openNewCoach = () => {
    setEditingCoach({
      id: `coach-${Date.now()}`,
      role: 'coach',
      name: '',
      phone: '',
      email: '',
      tscNumber: '',
      sportsCoached: sports[0] ? [sports[0].id] : [],
      qualifications: '',
      username: '',
      password: '',
      createdAt: new Date().toISOString().slice(0, 10),
    });
  };

  const handleSaveCoach = (coachData: UserAccount) => {
    const isNew = !users.some((u) => u.id === coachData.id);
    if (isNew) {
      const existingUsernames = users.map((u) => u.username);
      const username = generateCoachUsername(coachData.name, existingUsernames);
      const password = generatePassword();
      const created: UserAccount = {
        ...coachData,
        username,
        password,
      };
      onSaveUser(created);
      setCredentialBanner({
        name: created.name,
        username: created.username,
        password: created.password,
        action: 'New coach account created',
      });
    } else {
      onSaveUser(coachData);
    }
    setEditingCoach(null);
  };

  const handleResetPassword = (coach: UserAccount) => {
    const newPassword = generatePassword();
    const updated: UserAccount = { ...coach, password: newPassword };
    onSaveUser(updated);
    setCredentialBanner({
      name: updated.name,
      username: updated.username,
      password: newPassword,
      action: 'Password reset',
    });
  };

  const copyCredentials = (id: string, username: string, password: string) => {
    const text = `MANGO Login\nUsername: ${username}\nPassword: ${password}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Coaches & Staff Management</h2>
          <p className="text-sm text-slate-600">
            Add coaches with biodata and assigned sports. Usernames and passwords are generated automatically.
          </p>
        </div>

        <button
          onClick={openNewCoach}
          className="min-h-[46px] rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap self-start"
        >
          <UserPlus className="h-4 w-4 text-amber-300" />
          Add Coach
        </button>
      </div>

      {/* Auto-generated Credentials Alert */}
      {credentialBanner && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-amber-900 uppercase tracking-wide">
              {credentialBanner.action} — Share with {credentialBanner.name}
            </div>
            <div className="mt-1.5 font-mono text-sm text-slate-900 space-x-4">
              <span>
                Username: <strong>{credentialBanner.username}</strong>
              </span>
              <span>
                Password: <strong>{credentialBanner.password}</strong>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() =>
                copyCredentials('banner', credentialBanner.username, credentialBanner.password)
              }
              className="min-h-[42px] rounded-xl bg-emerald-900 px-3.5 text-xs font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedId === 'banner' ? <Check className="h-4 w-4 text-amber-300" /> : <Copy className="h-4 w-4 text-amber-300" />}
              {copiedId === 'banner' ? 'Copied' : 'Copy Login'}
            </button>
            <button
              onClick={() => setCredentialBanner(null)}
              className="min-h-[42px] min-w-[42px] rounded-xl border border-amber-300 flex items-center justify-center text-amber-900 hover:bg-amber-100 cursor-pointer"
              aria-label="Dismiss credentials banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Coaches List */}
      {coaches.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No coaches added yet. Click &ldquo;Add Coach&rdquo; to register your coaching staff.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {coaches.map((coach) => (
            <div
              key={coach.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{coach.name}</h3>
                    <div className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                      {coach.tscNumber || 'No TSC/Staff No.'} · {coach.phone}
                    </div>
                  </div>
                  <button
                    onClick={() => setEditingCoach(JSON.parse(JSON.stringify(coach)))}
                    className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                    title="Edit coach biodata"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>

                <div className="text-xs text-slate-700 space-y-1">
                  <div>
                    <span className="text-slate-500">Email:</span> {coach.email || '-'}
                  </div>
                  <div>
                    <span className="text-slate-500">Qualifications:</span> {coach.qualifications || '-'}
                  </div>
                  <div>
                    <span className="text-slate-500">Sports Coached:</span>{' '}
                    <span className="font-semibold text-emerald-900">
                      {coach.sportsCoached.map((id) => sportMap.get(id)?.name || id).join(', ') || 'None assigned'}
                    </span>
                  </div>
                </div>

                {/* Login Credentials Box */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="font-mono text-slate-800 flex items-center gap-2">
                    <KeyRound className="h-3.5 w-3.5 text-emerald-800 shrink-0" />
                    <span>
                      <strong>{coach.username}</strong> / <strong>{coach.password}</strong>
                    </span>
                  </div>
                  <button
                    onClick={() => copyCredentials(coach.id, coach.username, coach.password)}
                    className="text-emerald-800 font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === coach.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedId === coach.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <button
                  onClick={() => handleResetPassword(coach)}
                  className="min-h-[42px] rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Reset Password
                </button>

                <button
                  onClick={() => onDeleteUser(coach.id)}
                  className="min-h-[42px] rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Coach Modal */}
      {editingCoach && (
        <CoachFormModal
          coach={editingCoach}
          sports={sports}
          isNew={!users.some((u) => u.id === editingCoach.id)}
          onClose={() => setEditingCoach(null)}
          onSave={handleSaveCoach}
        />
      )}
    </div>
  );
};

interface CoachFormModalProps {
  coach: UserAccount;
  sports: Sport[];
  isNew: boolean;
  onClose: () => void;
  onSave: (coach: UserAccount) => void;
}

const CoachFormModal: React.FC<CoachFormModalProps> = ({
  coach,
  sports,
  isNew,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<UserAccount>(coach);

  const toggleSport = (sportId: string) => {
    setForm((prev) => {
      const exists = prev.sportsCoached.includes(sportId);
      return {
        ...prev,
        sportsCoached: exists
          ? prev.sportsCoached.filter((id) => id !== sportId)
          : [...prev.sportsCoached, sportId],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({ ...form, name: form.name.trim() });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between bg-emerald-950 px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-amber-300" />
            <h3 className="text-base font-bold">
              {isNew ? 'Add New Coach (Auto-Generates Login)' : `Edit Coach: ${coach.name}`}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[82vh] overflow-y-auto">
          {isNew && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-950">
              A unique <strong>username</strong> and <strong>password</strong> will be created automatically as soon as you save.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Coach Mary Atieno"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">TSC / Staff Number</label>
              <input
                type="text"
                value={form.tscNumber}
                onChange={(e) => setForm({ ...form, tscNumber: e.target.value })}
                placeholder="e.g., TSC-612390"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="e.g., +254 722 100 200"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="coach@school.sc.ke"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Coaching Qualifications</label>
            <input
              type="text"
              value={form.qualifications}
              onChange={(e) => setForm({ ...form, qualifications: e.target.value })}
              placeholder="e.g., KSSSA Athletics Level 1, First Aid Certified"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Sports Coached (Coach will only see these sports & teams)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {sports.map((sp) => {
                const checked = form.sportsCoached.includes(sp.id);
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => toggleSport(sp.id)}
                    className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                      checked
                        ? 'border-emerald-800 bg-emerald-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {sp.name}
                  </button>
                );
              })}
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
              {isNew ? 'Create Coach & Generate Login' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
