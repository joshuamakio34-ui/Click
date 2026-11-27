import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  Calendar,
  Compass,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Shield,
  Trophy,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  AppDatabase,
  EquipmentItem,
  FitnessRecord,
  Fixture,
  NavSection,
  SchoolSettings,
  SkillAssessment,
  Sport,
  Student,
  Team,
  UserAccount,
} from './types';
import {
  loadDatabase,
  resetDatabaseToDefaults,
  saveDatabase,
} from './utils/storage';
import { LoginScreen } from './components/LoginScreen';
import { PrintPayload, PrintPreviewModal } from './components/PrintViews';
import { Dashboard } from './pages/Dashboard';
import { SportsLibrary } from './pages/SportsLibrary';
import { StudentsPage } from './pages/StudentsPage';
import { TeamsPage } from './pages/TeamsPage';
import { SkillsFitnessPage } from './pages/SkillsFitnessPage';
import { EquipmentPage } from './pages/EquipmentPage';
import { FieldsPage } from './pages/FieldsPage';
import { FixturesPage } from './pages/FixturesPage';
import { CoachesPage } from './pages/CoachesPage';
import { SettingsBackupPage } from './pages/SettingsBackupPage';

const SESSION_USER_KEY = 'sporting_man_active_user_id';

export default function App() {
  const [db, setDb] = useState<AppDatabase>(() => loadDatabase());
  const [activeUserId, setActiveUserId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(SESSION_USER_KEY);
    } catch {
      return null;
    }
  });
  const [section, setSection] = useState<NavSection>('dashboard');
  const [fieldGuideSportId, setFieldGuideSportId] = useState<string | undefined>(undefined);
  const [printPayload, setPrintPayload] = useState<PrintPayload | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persist database automatically on every update
  useEffect(() => {
    saveDatabase(db);
  }, [db]);

  const currentUser = useMemo(
    () => db.users.find((u) => u.id === activeUserId) || null,
    [db.users, activeUserId]
  );

  const handleLogin = (user: UserAccount) => {
    setActiveUserId(user.id);
    try {
      localStorage.setItem(SESSION_USER_KEY, user.id);
    } catch {
      // Ignore
    }
    setSection('dashboard');
  };

  const handleLogout = () => {
    setActiveUserId(null);
    try {
      localStorage.removeItem(SESSION_USER_KEY);
    } catch {
      // Ignore
    }
    setMobileMenuOpen(false);
  };

  // Role-based scoping for Coach vs Admin (Sports Teacher)
  const isAdmin = currentUser?.role === 'admin';
  const allowedSportSet = useMemo(() => {
    if (!currentUser) return new Set<string>();
    if (currentUser.role === 'admin') {
      return new Set(db.sports.map((s) => s.id));
    }
    return new Set(currentUser.sportsCoached);
  }, [currentUser, db.sports]);

  const scopedSports = useMemo(
    () => (isAdmin ? db.sports : db.sports.filter((s) => allowedSportSet.has(s.id))),
    [db.sports, isAdmin, allowedSportSet]
  );

  const scopedTeams = useMemo(() => {
    if (isAdmin) return db.teams;
    return db.teams.filter(
      (t) => allowedSportSet.has(t.sportId) || t.coachId === currentUser?.id
    );
  }, [db.teams, isAdmin, allowedSportSet, currentUser]);

  const scopedStudents = useMemo(() => {
    if (isAdmin) return db.students;
    const teamStudentIds = new Set(scopedTeams.flatMap((t) => t.players.map((p) => p.studentId)));
    return db.students.filter(
      (st) =>
        st.sportsJoined.some((spId) => allowedSportSet.has(spId)) ||
        teamStudentIds.has(st.id)
    );
  }, [db.students, isAdmin, allowedSportSet, scopedTeams]);

  const scopedEquipment = useMemo(() => {
    if (isAdmin) return db.equipment;
    return db.equipment.filter(
      (eq) => eq.sportId === 'general' || allowedSportSet.has(eq.sportId)
    );
  }, [db.equipment, isAdmin, allowedSportSet]);

  const scopedFixtures = useMemo(() => {
    if (isAdmin) return db.fixtures;
    return db.fixtures.filter((f) => allowedSportSet.has(f.sportId));
  }, [db.fixtures, isAdmin, allowedSportSet]);

  if (!currentUser) {
    return (
      <LoginScreen
        settings={db.settings}
        users={db.users}
        onLogin={handleLogin}
      />
    );
  }

  // Navigation items
  const navItems: Array<{
    id: NavSection;
    label: string;
    icon: React.FC<{ className?: string }>;
    adminOnly?: boolean;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sports', label: 'Sports Library', icon: BookOpen },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'teams', label: 'Teams', icon: Shield },
    { id: 'skills_fitness', label: 'Skills & Fitness', icon: Activity },
    { id: 'equipment', label: 'Equipment', icon: Package },
    { id: 'fields', label: 'Field Guides', icon: Compass },
    { id: 'fixtures', label: 'Fixtures', icon: Calendar },
    { id: 'coaches', label: 'Coaches', icon: UserCheck, adminOnly: true },
    { id: 'settings', label: 'Backup & School', icon: HardDrive },
  ];

  const visibleNav = navItems.filter((item) => !item.adminOnly || isAdmin);

  const navigateTo = (target: NavSection) => {
    setSection(target);
    setMobileMenuOpen(false);
  };

  // Database Mutators
  const upsertSport = (sport: Sport) => {
    setDb((prev) => {
      const exists = prev.sports.some((s) => s.id === sport.id);
      return {
        ...prev,
        sports: exists
          ? prev.sports.map((s) => (s.id === sport.id ? sport : s))
          : [...prev.sports, sport],
      };
    });
  };

  const upsertStudent = (student: Student) => {
    setDb((prev) => {
      const exists = prev.students.some((s) => s.id === student.id);
      return {
        ...prev,
        students: exists
          ? prev.students.map((s) => (s.id === student.id ? student : s))
          : [student, ...prev.students],
      };
    });
  };

  const importStudents = (list: Omit<Student, 'id'>[]) => {
    setDb((prev) => {
      const created: Student[] = list.map((item, idx) => ({
        ...item,
        id: `stu-${Date.now()}-${idx}`,
      }));
      return {
        ...prev,
        students: [...created, ...prev.students],
      };
    });
  };

  const deleteStudent = (id: string) => {
    setDb((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== id),
      teams: prev.teams.map((t) => ({
        ...t,
        captainId: t.captainId === id ? '' : t.captainId,
        players: t.players.filter((p) => p.studentId !== id),
      })),
    }));
  };

  const upsertTeam = (team: Team) => {
    setDb((prev) => {
      const exists = prev.teams.some((t) => t.id === team.id);
      return {
        ...prev,
        teams: exists
          ? prev.teams.map((t) => (t.id === team.id ? team : t))
          : [...prev.teams, team],
      };
    });
  };

  const deleteTeam = (id: string) => {
    setDb((prev) => ({
      ...prev,
      teams: prev.teams.filter((t) => t.id !== id),
    }));
  };

  const upsertSkillAssessment = (assessment: SkillAssessment) => {
    setDb((prev) => {
      const exists = prev.skillAssessments.some((a) => a.id === assessment.id);
      return {
        ...prev,
        skillAssessments: exists
          ? prev.skillAssessments.map((a) => (a.id === assessment.id ? assessment : a))
          : [...prev.skillAssessments, assessment],
      };
    });
  };

  const upsertFitnessRecord = (record: FitnessRecord) => {
    setDb((prev) => {
      const exists = prev.fitnessRecords.some((f) => f.id === record.id);
      return {
        ...prev,
        fitnessRecords: exists
          ? prev.fitnessRecords.map((f) => (f.id === record.id ? record : f))
          : [...prev.fitnessRecords, record],
      };
    });
  };

  const upsertEquipment = (item: EquipmentItem) => {
    setDb((prev) => {
      const exists = prev.equipment.some((e) => e.id === item.id);
      return {
        ...prev,
        equipment: exists
          ? prev.equipment.map((e) => (e.id === item.id ? item : e))
          : [item, ...prev.equipment],
      };
    });
  };

  const deleteEquipment = (id: string) => {
    setDb((prev) => ({
      ...prev,
      equipment: prev.equipment.filter((e) => e.id !== id),
    }));
  };

  const upsertFixture = (fixture: Fixture) => {
    setDb((prev) => {
      const exists = prev.fixtures.some((f) => f.id === fixture.id);
      return {
        ...prev,
        fixtures: exists
          ? prev.fixtures.map((f) => (f.id === fixture.id ? fixture : f))
          : [fixture, ...prev.fixtures],
      };
    });
  };

  const deleteFixture = (id: string) => {
    setDb((prev) => ({
      ...prev,
      fixtures: prev.fixtures.filter((f) => f.id !== id),
    }));
  };

  const upsertUser = (user: UserAccount) => {
    setDb((prev) => {
      const exists = prev.users.some((u) => u.id === user.id);
      return {
        ...prev,
        users: exists
          ? prev.users.map((u) => (u.id === user.id ? user : u))
          : [...prev.users, user],
      };
    });
  };

  const deleteUser = (id: string) => {
    setDb((prev) => ({
      ...prev,
      users: prev.users.filter((u) => u.id !== id),
    }));
  };

  const saveSettings = (settings: SchoolSettings) => {
    setDb((prev) => ({ ...prev, settings }));
  };

  const restoreDatabase = (nextDb: AppDatabase) => {
    setDb(nextDb);
  };

  const resetDefaults = () => {
    const fresh = resetDatabaseToDefaults();
    setDb(fresh);
  };

  const activeNavLabel = visibleNav.find((n) => n.id === section)?.label || 'Dashboard';

  return (
    <div className="min-h-screen bg-[#F6F8F6] text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-emerald-950 text-white border-r border-emerald-900">
        <div className="p-5 border-b border-emerald-900 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center shrink-0">
            <Trophy className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-lg font-bold tracking-tight text-white truncate">
              MANGO
            </div>
            <div className="text-[11px] text-amber-300 truncate">
              {db.settings.schoolName}
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`w-full min-h-[44px] rounded-xl px-3.5 py-2 text-sm font-semibold flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-amber-400 text-emerald-950'
                    : 'text-emerald-100 hover:bg-emerald-900/70 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-emerald-950' : 'text-amber-300'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-emerald-900 space-y-3">
          <div className="text-xs">
            <div className="font-semibold text-white truncate">{currentUser.name}</div>
            <div className="text-emerald-300 mt-0.5">
              {currentUser.role === 'admin' ? 'Sports Teacher (Admin)' : 'Coach'}
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full min-h-[42px] rounded-xl border border-emerald-800 px-3 text-xs font-semibold text-emerald-100 hover:bg-emerald-900 flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut className="h-4 w-4 text-amber-300" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top Bar (Compact 52px on mobile) */}
        <header className="no-print sticky top-0 z-30 h-[54px] bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden min-h-[40px] min-w-[40px] -ml-1 rounded-lg flex items-center justify-center text-emerald-950 hover:bg-slate-100 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="font-display font-bold text-base sm:text-lg text-emerald-950 truncate">
              {activeNavLabel}
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600 truncate">
            <span>{db.settings.schoolName}</span>
            <span aria-hidden="true">·</span>
            <span>{db.settings.currentTerm} {db.settings.academicYear}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => navigateTo('settings')}
              className="min-h-[38px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-emerald-950 hover:bg-emerald-50 cursor-pointer whitespace-nowrap"
            >
              Backup Data
            </button>
          </div>
        </header>

        {/* Viewport Content */}
        <main className="no-print flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-7xl w-full mx-auto">
          {section === 'dashboard' && (
            <Dashboard
              currentUser={currentUser}
              settings={db.settings}
              sports={scopedSports}
              students={scopedStudents}
              teams={scopedTeams}
              fixtures={scopedFixtures}
              equipment={scopedEquipment}
              onNavigate={navigateTo}
              onPrintTeamSheet={(team) => setPrintPayload({ kind: 'team_sheet', team })}
            />
          )}

          {section === 'sports' && (
            <SportsLibrary
              sports={scopedSports}
              isAdmin={isAdmin}
              onSaveSport={upsertSport}
              onOpenFieldGuide={(sportId) => {
                setFieldGuideSportId(sportId);
                setSection('fields');
              }}
            />
          )}

          {section === 'students' && (
            <StudentsPage
              students={scopedStudents}
              sports={scopedSports}
              allSports={db.sports}
              isAdmin={isAdmin}
              onSaveStudent={upsertStudent}
              onImportStudents={importStudents}
              onDeleteStudent={deleteStudent}
            />
          )}

          {section === 'teams' && (
            <TeamsPage
              teams={scopedTeams}
              sports={scopedSports}
              allSports={db.sports}
              students={db.students}
              users={db.users}
              currentUser={currentUser}
              onSaveTeam={upsertTeam}
              onDeleteTeam={deleteTeam}
              onPrintTeamSheet={(team) => setPrintPayload({ kind: 'team_sheet', team })}
            />
          )}

          {section === 'skills_fitness' && (
            <SkillsFitnessPage
              sports={scopedSports}
              students={scopedStudents}
              teams={scopedTeams}
              settings={db.settings}
              skillAssessments={db.skillAssessments}
              fitnessRecords={db.fitnessRecords}
              onSaveSkillAssessment={upsertSkillAssessment}
              onSaveFitnessRecord={upsertFitnessRecord}
            />
          )}

          {section === 'equipment' && (
            <EquipmentPage
              equipment={scopedEquipment}
              sports={scopedSports}
              allSports={db.sports}
              onSaveItem={upsertEquipment}
              onDeleteItem={deleteEquipment}
              onPrintReport={(items) => setPrintPayload({ kind: 'equipment_report', items })}
            />
          )}

          {section === 'fields' && (
            <FieldsPage
              sports={scopedSports}
              initialSportId={fieldGuideSportId}
              onPrintFieldGuide={(sport) => setPrintPayload({ kind: 'field_guide', sport })}
            />
          )}

          {section === 'fixtures' && (
            <FixturesPage
              fixtures={scopedFixtures}
              sports={scopedSports}
              allSports={db.sports}
              teams={scopedTeams}
              onSaveFixture={upsertFixture}
              onDeleteFixture={deleteFixture}
            />
          )}

          {section === 'coaches' && isAdmin && (
            <CoachesPage
              users={db.users}
              sports={db.sports}
              onSaveUser={upsertUser}
              onDeleteUser={deleteUser}
            />
          )}

          {section === 'settings' && (
            <SettingsBackupPage
              db={db}
              isAdmin={isAdmin}
              onSaveSettings={saveSettings}
              onRestoreDatabase={restoreDatabase}
              onResetDefaults={resetDefaults}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (56px height, primary thumb actions) */}
      <nav className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-30 h-[58px] bg-white/95 backdrop-blur border-t border-slate-200 grid grid-cols-5 items-center px-1">
        {[
          { id: 'dashboard' as NavSection, label: 'Home', icon: LayoutDashboard },
          { id: 'students' as NavSection, label: 'Students', icon: Users },
          { id: 'teams' as NavSection, label: 'Teams', icon: Shield },
          { id: 'skills_fitness' as NavSection, label: 'Fitness', icon: Activity },
          { id: 'fixtures' as NavSection, label: 'Matches', icon: Calendar },
        ].map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-lg cursor-pointer ${
                active ? 'text-emerald-900 font-bold' : 'text-slate-500'
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? 'text-emerald-800' : ''}`} />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Slide-Over Drawer for All Modules */}
      {mobileMenuOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex">
          <div className="w-72 max-w-[85vw] bg-emerald-950 text-white h-full flex flex-col justify-between p-4">
            <div className="overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-emerald-900">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-bold text-base">MANGO</div>
                    <div className="text-[11px] text-amber-300 truncate max-w-[150px]">
                      {db.settings.schoolName}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-1">
                {visibleNav.map((item) => {
                  const Icon = item.icon;
                  const active = section === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`w-full min-h-[46px] rounded-xl px-3.5 text-sm font-semibold flex items-center gap-3 cursor-pointer ${
                        active
                          ? 'bg-amber-400 text-emerald-950'
                          : 'text-emerald-100 hover:bg-emerald-900/70'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${active ? 'text-emerald-950' : 'text-amber-300'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-emerald-900 space-y-3">
              <div className="text-xs">
                <div className="font-semibold text-white">{currentUser.name}</div>
                <div className="text-emerald-300">
                  {currentUser.role === 'admin' ? 'Sports Teacher (Admin)' : 'Coach'}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full min-h-[44px] rounded-xl border border-emerald-800 text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="h-4 w-4 text-amber-300" />
                Sign Out
              </button>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Print Preview Modal */}
      {printPayload && (
        <PrintPreviewModal
          payload={printPayload}
          settings={db.settings}
          sports={db.sports}
          students={db.students}
          users={db.users}
          onClose={() => setPrintPayload(null)}
        />
      )}
    </div>
  );
}
