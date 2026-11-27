import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  RotateCcw,
  Save,
  Upload,
} from 'lucide-react';
import { AppDatabase, SchoolSettings } from '../types';
import { downloadTextFile } from '../utils/storage';

interface SettingsBackupPageProps {
  db: AppDatabase;
  isAdmin: boolean;
  onSaveSettings: (settings: SchoolSettings) => void;
  onRestoreDatabase: (nextDb: AppDatabase) => void;
  onResetDefaults: () => void;
}

export const SettingsBackupPage: React.FC<SettingsBackupPageProps> = ({
  db,
  isAdmin,
  onSaveSettings,
  onRestoreDatabase,
  onResetDefaults,
}) => {
  const [form, setForm] = useState<SchoolSettings>(db.settings);
  const [savedMsg, setSavedMsg] = useState('');
  const [backupMsg, setBackupMsg] = useState('');
  const [backupError, setBackupError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(form);
    setSavedMsg('School profile updated.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const handleExportJSON = () => {
    const filename = `mango_backup_${new Date().toISOString().slice(0, 10)}.json`;
    downloadTextFile(filename, JSON.stringify(db, null, 2), 'application/json');
    setBackupMsg('Full school backup file downloaded.');
    setBackupError('');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '')) as AppDatabase;
        if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.sports)) {
          setBackupError('Selected file is not a valid MANGO backup.');
          return;
        }
        onRestoreDatabase(parsed);
        setForm(parsed.settings);
        setBackupError('');
        setBackupMsg('Backup restored successfully.');
      } catch {
        setBackupError('Could not read backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">School Settings & Offline Backup</h2>
        <p className="text-sm text-slate-600">
          All records save automatically on this device. Export backups regularly so no data is lost.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* School Profile */}
        <form
          onSubmit={handleSaveSettings}
          className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">School Identity (Shown on Printouts)</h3>
            {savedMsg && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                {savedMsg}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">School Name</label>
              <input
                type="text"
                value={form.schoolName}
                onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                disabled={!isAdmin}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm disabled:bg-slate-50"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">County</label>
              <input
                type="text"
                value={form.county}
                onChange={(e) => setForm({ ...form, county: e.target.value })}
                disabled={!isAdmin}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Sub-County / Zone</label>
              <input
                type="text"
                value={form.subCounty}
                onChange={(e) => setForm({ ...form, subCounty: e.target.value })}
                disabled={!isAdmin}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Current Term</label>
              <select
                value={form.currentTerm}
                onChange={(e) =>
                  setForm({ ...form, currentTerm: e.target.value as SchoolSettings['currentTerm'] })
                }
                disabled={!isAdmin}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white disabled:bg-slate-50"
              >
                <option value="Term 1">Term 1</option>
                <option value="Term 2">Term 2</option>
                <option value="Term 3">Term 3</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Academic Year</label>
              <input
                type="number"
                value={form.academicYear}
                onChange={(e) => setForm({ ...form, academicYear: Number(e.target.value) || 2026 })}
                disabled={!isAdmin}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm font-mono disabled:bg-slate-50"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">School Motto</label>
              <input
                type="text"
                value={form.motto}
                onChange={(e) => setForm({ ...form, motto: e.target.value })}
                disabled={!isAdmin}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm disabled:bg-slate-50"
              />
            </div>
          </div>

          {isAdmin ? (
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="min-h-[46px] rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-300" />
                Save School Profile
              </button>
            </div>
          ) : (
            <p className="text-xs text-slate-500">
              Only the Sports Teacher (Admin) can edit school details.
            </p>
          )}
        </form>

        {/* Backup & Restore */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <HardDrive className="h-5 w-5 text-emerald-800" />
            <h3 className="text-base font-bold text-slate-900">Local Storage & Backups</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-slate-500 font-sans">Students</div>
              <div className="text-lg font-bold text-slate-900">{db.students.length}</div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-slate-500 font-sans">Teams</div>
              <div className="text-lg font-bold text-slate-900">{db.teams.length}</div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-slate-500 font-sans">Fitness Logs</div>
              <div className="text-lg font-bold text-slate-900">{db.fitnessRecords.length}</div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-slate-500 font-sans">Fixtures</div>
              <div className="text-lg font-bold text-slate-900">{db.fixtures.length}</div>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleExportJSON}
              className="w-full min-h-[48px] rounded-xl bg-emerald-900 px-4 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="h-4 w-4 text-amber-300" />
              Export Full Backup (.json)
            </button>

            {isAdmin && (
              <label className="w-full min-h-[48px] rounded-xl border border-emerald-300 bg-emerald-50 px-4 text-sm font-semibold text-emerald-950 hover:bg-emerald-100 inline-flex items-center justify-center gap-2 cursor-pointer">
                <Upload className="h-4 w-4" />
                Restore From Backup (.json)
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {backupMsg && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
              {backupMsg}
            </div>
          )}
          {backupError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-800">
              {backupError}
            </div>
          )}

          {isAdmin && (
            <div className="border-t border-slate-100 pt-4">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-800 hover:border-red-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset to Sample Kenyan JSS Data
                </button>
              ) : (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 space-y-2.5">
                  <div className="text-xs font-semibold text-red-900">
                    Replace current device data with the default sample school dataset?
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefaults();
                        setConfirmReset(false);
                        setBackupMsg('Sample dataset restored.');
                      }}
                      className="flex-1 min-h-[40px] rounded-lg bg-red-700 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
                    >
                      Yes, Reset Data
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="flex-1 min-h-[40px] rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
