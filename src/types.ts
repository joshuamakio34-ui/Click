export type UserRole = 'admin' | 'coach';

export interface UserAccount {
  id: string;
  role: UserRole;
  name: string;
  phone: string;
  email: string;
  tscNumber: string; // TSC / Staff Number
  sportsCoached: string[]; // Sport IDs
  qualifications: string;
  username: string;
  password: string;
  createdAt: string;
}

export interface VideoResource {
  title: string;
  url: string;
  type: 'youtube_short' | 'google_link';
}

export type FieldDiagramType =
  | 'football'
  | 'netball'
  | 'volleyball'
  | 'basketball'
  | 'handball'
  | 'rugby'
  | 'hockey'
  | 'athletics'
  | 'tennis'
  | 'table_tennis'
  | 'badminton'
  | 'cricket'
  | 'swimming'
  | 'chess_draughts';

export interface Sport {
  id: string;
  name: string;
  category: 'Field & Court' | 'Track & Field' | 'Racket & Bat' | 'Aquatics & Board';
  rulesSummary: string;
  teamSize: string;
  equipmentList: string[];
  fieldDimensions: string;
  markingGuide: string;
  markingSteps: string[];
  markingMaterials: string[];
  diagramType: FieldDiagramType;
  skills: string[];
  positions: string[];
  links: VideoResource[];
}

export type Gender = 'Boys' | 'Girls';

export interface Student {
  id: string;
  admissionNo: string;
  name: string;
  studentClass: string; // e.g., "Grade 7 East", "Grade 8 North", "Grade 9 South"
  gender: Gender;
  dob: string; // YYYY-MM-DD
  guardianContact: string;
  medicalNotes: string;
  sportsJoined: string[]; // Sport IDs
}

export interface TeamPlayer {
  studentId: string;
  position: string;
  jerseyNo?: string;
}

export interface Team {
  id: string;
  name: string; // e.g., "U15 Boys Football A"
  sportId: string;
  ageGroup: 'U13' | 'U15' | 'Open JSS';
  gender: 'Boys' | 'Girls' | 'Mixed';
  coachId: string; // UserAccount ID
  captainId: string; // Student ID
  players: TeamPlayer[];
}

export interface SkillAssessment {
  id: string;
  studentId: string;
  sportId: string;
  term: 'Term 1' | 'Term 2' | 'Term 3';
  year: number;
  date: string;
  ratings: Record<string, number>; // skillName -> 1..5
  notes?: string;
}

export interface FitnessRecord {
  id: string;
  studentId: string;
  term: 'Term 1' | 'Term 2' | 'Term 3';
  year: number;
  date: string;
  sprint100m: number | null; // seconds (lower is better)
  beepTest: number | null; // level e.g., 7.4 (higher is better)
  cooper12Min: number | null; // meters (higher is better)
  pushUps: number | null; // reps in 60s
  sitUps: number | null; // reps in 60s
  flexibility: number | null; // cm sit-and-reach
}

export type EquipmentCondition = 'New' | 'Good' | 'Fair' | 'Needs Repair' | 'Damaged';

export interface EquipmentItem {
  id: string;
  sportId: string; // or 'general'
  item: string;
  quantity: number;
  minStock: number;
  condition: EquipmentCondition;
  storageLocation: string;
  borrowedBy: string;
  returnDate: string;
}

export type FixtureStatus = 'Upcoming' | 'Completed' | 'Postponed';

export interface Fixture {
  id: string;
  title: string; // e.g., "Sub-County JSS League"
  sportId: string;
  teamId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  opponent: string;
  venue: string;
  mapsUrl: string;
  status: FixtureStatus;
  homeScore: number | null;
  opponentScore: number | null;
  notes?: string;
}

export interface SchoolSettings {
  schoolName: string;
  county: string;
  subCounty: string;
  currentTerm: 'Term 1' | 'Term 2' | 'Term 3';
  academicYear: number;
  motto: string;
}

export interface AppDatabase {
  settings: SchoolSettings;
  users: UserAccount[];
  sports: Sport[];
  students: Student[];
  teams: Team[];
  skillAssessments: SkillAssessment[];
  fitnessRecords: FitnessRecord[];
  equipment: EquipmentItem[];
  fixtures: Fixture[];
}

export type NavSection =
  | 'dashboard'
  | 'sports'
  | 'students'
  | 'teams'
  | 'skills_fitness'
  | 'equipment'
  | 'fields'
  | 'fixtures'
  | 'coaches'
  | 'settings';
