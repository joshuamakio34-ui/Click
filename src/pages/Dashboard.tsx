import React from 'react';
import {
  Activity,
  AlertTriangle,
  Calendar,
  ChevronRight,
  Compass,
  ExternalLink,
  Package,
  Plus,
  Printer,
  Shield,
  Users,
} from 'lucide-react';
import {
  EquipmentItem,
  Fixture,
  NavSection,
  SchoolSettings,
  Sport,
  Student,
  Team,
  UserAccount,
} from '../types';

interface DashboardProps {
  currentUser: UserAccount;
  settings: SchoolSettings;
  sports: Sport[];
  students: Student[];
  teams: Team[];
  fixtures: Fixture[];
  equipment: EquipmentItem[];
  onNavigate: (section: NavSection) => void;
  onPrintTeamSheet: (team: Team) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  currentUser,
  settings,
  sports,
  students,
  teams,
  fixtures,
  equipment,
  onNavigate,
  onPrintTeamSheet,
}) => {
  const sportMap = new Map(sports.map((s) => [s.id, s]));
  const teamMap = new Map(teams.map((t) => [t.id, t]));

  const upcomingMatches = fixtures
    .filter((f) => f.status === 'Upcoming')
    .sort((a, b) => a.date.localeCompare(b.date));

  const recentResults = fixtures
    .filter((f) => f.status === 'Completed')
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  const lowStockItems = equipment.filter((e) => e.quantity <= e.minStock);

  return (
    <div className="space-y-6">
      {/* School Banner */}
      <div className="rounded-2xl bg-emerald-950 text-white p-5 sm:p-7 border border-emerald-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-amber-300">
            {settings.schoolName} · {settings.currentTerm} {settings.academicYear}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1 text-balance">
            Welcome back, {currentUser.name}
          </h2>
          <p className="text-sm text-emerald-100/90 mt-1">
            {currentUser.role === 'admin'
              ? `Sports Teacher Overview · Managing all ${sports.length} school sports`
              : `Coach Overview · Assigned to ${currentUser.sportsCoached
                  .map((id) => sportMap.get(id)?.name || id)
                  .join(', ')}`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          {teams[0] && (
            <button
              onClick={() => onPrintTeamSheet(teams[0])}
              className="min-h-[46px] rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-emerald-950 hover:bg-amber-300 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" />
              Print Team Sheet
            </button>
          )}
          <button
            onClick={() => onNavigate('fixtures')}
            className="min-h-[46px] rounded-xl border border-emerald-700 bg-emerald-900/70 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Calendar className="h-4 w-4 text-amber-300" />
            View Fixtures
          </button>
        </div>
      </div>

      {/* 4 Core KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <button
          onClick={() => onNavigate('students')}
          className="text-left rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 hover:border-emerald-700 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Students</span>
            <Users className="h-4 w-4 text-emerald-800" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 font-mono tabular-nums">
            {students.length}
          </div>
          <div className="mt-1 text-xs text-emerald-800 font-medium flex items-center gap-1">
            <span>{currentUser.role === 'admin' ? 'All enrolled athletes' : 'In your sports'}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('teams')}
          className="text-left rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 hover:border-emerald-700 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>School Teams</span>
            <Shield className="h-4 w-4 text-emerald-800" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 font-mono tabular-nums">
            {teams.length}
          </div>
          <div className="mt-1 text-xs text-emerald-800 font-medium flex items-center gap-1">
            <span>Manage squads</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('fixtures')}
          className="text-left rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 hover:border-emerald-700 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Upcoming Matches</span>
            <Calendar className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 font-mono tabular-nums">
            {upcomingMatches.length}
          </div>
          <div className="mt-1 text-xs text-slate-600 font-medium flex items-center gap-1">
            <span>
              {upcomingMatches[0] ? `Next: ${upcomingMatches[0].date}` : 'No scheduled games'}
            </span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('equipment')}
          className={`text-left rounded-2xl border p-4 sm:p-5 transition-colors cursor-pointer ${
            lowStockItems.length > 0
              ? 'border-amber-300 bg-amber-50/70 hover:border-amber-500'
              : 'border-slate-200 bg-white hover:border-emerald-700'
          }`}
        >
          <div className="flex items-center justify-between text-slate-600 text-xs font-medium">
            <span>Low-Stock Items</span>
            <AlertTriangle
              className={`h-4 w-4 ${lowStockItems.length > 0 ? 'text-amber-700' : 'text-emerald-800'}`}
            />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 font-mono tabular-nums">
            {lowStockItems.length}
          </div>
          <div className="mt-1 text-xs font-medium text-amber-800 flex items-center gap-1">
            <span>{lowStockItems.length > 0 ? 'Needs restocking' : 'All stock adequate'}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </button>
      </div>

      {/* Big Mobile-Friendly Quick Actions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <h3 className="text-base font-bold text-slate-900 mb-3">Quick Field Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => onNavigate('students')}
            className="min-h-[56px] rounded-xl bg-emerald-900 px-4 py-3 text-left text-white hover:bg-emerald-800 active:scale-[0.99] transition-all flex items-center gap-3 cursor-pointer"
          >
            <Plus className="h-5 w-5 text-amber-300 shrink-0" />
            <span className="text-sm font-semibold leading-tight">Add / Import Students</span>
          </button>

          <button
            onClick={() => onNavigate('skills_fitness')}
            className="min-h-[56px] rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-left text-emerald-950 hover:bg-emerald-100 active:scale-[0.99] transition-all flex items-center gap-3 cursor-pointer"
          >
            <Activity className="h-5 w-5 text-emerald-800 shrink-0" />
            <span className="text-sm font-semibold leading-tight">Skills & Fitness Log</span>
          </button>

          <button
            onClick={() => onNavigate('fields')}
            className="min-h-[56px] rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-left text-slate-900 hover:bg-amber-100 active:scale-[0.99] transition-all flex items-center gap-3 cursor-pointer"
          >
            <Compass className="h-5 w-5 text-amber-700 shrink-0" />
            <span className="text-sm font-semibold leading-tight">Field Marking Guide</span>
          </button>

          <button
            onClick={() => onNavigate('equipment')}
            className="min-h-[56px] rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-left text-slate-900 hover:bg-slate-100 active:scale-[0.99] transition-all flex items-center gap-3 cursor-pointer"
          >
            <Package className="h-5 w-5 text-emerald-800 shrink-0" />
            <span className="text-sm font-semibold leading-tight">Borrow / Check Gear</span>
          </button>
        </div>
      </div>

      {/* Two-Column Split: Upcoming Matches & Low Stock / Recent Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upcoming Fixtures */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="text-base font-bold text-slate-900">Upcoming Matches</h3>
            <button
              onClick={() => onNavigate('fixtures')}
              className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
            >
              Manage all fixtures
            </button>
          </div>

          {upcomingMatches.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
              No upcoming fixtures scheduled. Add a match in Fixtures.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {upcomingMatches.slice(0, 5).map((fix) => {
                const sport = sportMap.get(fix.sportId);
                const team = teamMap.get(fix.teamId);
                return (
                  <div key={fix.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-500">
                        {sport?.name || fix.sportId} · {fix.title}
                      </div>
                      <div className="font-semibold text-slate-900 mt-0.5">
                        {team?.name || 'School Team'} vs {fix.opponent}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5 font-mono tabular-nums">
                        {fix.date} at {fix.time} · {fix.venue}
                      </div>
                    </div>
                    {fix.mapsUrl && (
                      <a
                        href={fix.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-50 inline-flex items-center gap-1.5 self-start sm:self-center whitespace-nowrap shrink-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Google Maps
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Low Stock Warnings + Recent Results */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-base font-bold text-slate-900">Equipment Alerts</h3>
              <button
                onClick={() => onNavigate('equipment')}
                className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
              >
                Open inventory
              </button>
            </div>
            {lowStockItems.length === 0 ? (
              <p className="text-sm text-slate-600">
                Every equipment item meets minimum stock levels.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {lowStockItems.map((item) => (
                  <div key={item.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{item.item}</div>
                      <div className="text-xs text-slate-500">
                        {item.sportId === 'general' ? 'General' : sportMap.get(item.sportId)?.name} · {item.storageLocation}
                      </div>
                    </div>
                    <div className="text-right font-mono tabular-nums shrink-0">
                      <div className="text-sm font-bold text-red-700">{item.quantity} left</div>
                      <div className="text-[11px] text-slate-500">Min {item.minStock}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-base font-bold text-slate-900 mb-3">Recent Match Results</h3>
            {recentResults.length === 0 ? (
              <p className="text-sm text-slate-500">No completed match scores recorded yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentResults.map((res) => {
                  const won = (res.homeScore ?? 0) > (res.opponentScore ?? 0);
                  const draw = (res.homeScore ?? 0) === (res.opponentScore ?? 0);
                  return (
                    <div key={res.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          vs {res.opponent}
                        </div>
                        <div className="text-xs text-slate-500">
                          {sportMap.get(res.sportId)?.name} · {res.date}
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <div className="text-sm font-bold text-slate-900">
                          {res.homeScore} - {res.opponentScore}
                        </div>
                        <div className={`text-xs font-semibold ${won ? 'text-emerald-700' : draw ? 'text-amber-700' : 'text-red-700'}`}>
                          {won ? 'Win' : draw ? 'Draw' : 'Loss'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
