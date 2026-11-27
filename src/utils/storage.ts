import { AppDatabase, Sport, Student } from '../types';
import { createDefaultDatabase } from '../data/defaultData';

const STORAGE_KEY = 'sporting_man_jss_db_v1';

export function loadDatabase(): AppDatabase {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const defaults = createDefaultDatabase();
      saveDatabase(defaults);
      return defaults;
    }
    const parsed = JSON.parse(raw) as AppDatabase;
    if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.sports)) {
      return createDefaultDatabase();
    }
    return parsed;
  } catch {
    return createDefaultDatabase();
  }
}

export function saveDatabase(db: AppDatabase): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Storage quota exceeded or restricted
  }
}

export function resetDatabaseToDefaults(): AppDatabase {
  const defaults = createDefaultDatabase();
  saveDatabase(defaults);
  return defaults;
}

export function generatePassword(): string {
  const words = ['Simba', 'Twiga', 'Kifaru', 'Chui', 'Nyati', 'Tai', 'Punda', 'Kudu'];
  const word = words[Math.floor(Math.random() * words.length)];
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `${word}#${digits}`;
}

export function generateCoachUsername(fullName: string, existingUsernames: string[]): string {
  const parts = fullName
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  let base = 'coach';
  if (parts.length >= 2) {
    base = `${parts[0][0]}.${parts[parts.length - 1]}`;
  } else if (parts.length === 1) {
    base = parts[0];
  }

  let candidate = base;
  let counter = 2;
  const lowerExisting = new Set(existingUsernames.map((u) => u.toLowerCase()));
  while (lowerExisting.has(candidate.toLowerCase())) {
    candidate = `${base}${counter}`;
    counter += 1;
  }
  return candidate;
}

export function calculateAge(dob: string, refDate = new Date()): number | null {
  if (!dob) return null;
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return null;
  let age = refDate.getFullYear() - birth.getFullYear();
  const m = refDate.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && refDate.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function parseStudentsCSV(
  csvText: string,
  sports: Sport[]
): { students: Omit<Student, 'id'>[]; errors: string[] } {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return { students: [], errors: ['CSV file is empty.'] };
  }

  const headerParts = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const hasHeader =
    headerParts.some((h) => h.includes('adm') || h.includes('name') || h.includes('class'));

  const startIndex = hasHeader ? 1 : 0;
  const sportByName = new Map<string, string>();
  sports.forEach((s) => {
    sportByName.set(s.name.toLowerCase(), s.id);
    sportByName.set(s.id.toLowerCase(), s.id);
  });

  const parsed: Omit<Student, 'id'>[] = [];
  const errors: string[] = [];

  for (let i = startIndex; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]);
    if (cols.length < 3) {
      errors.push(`Row ${i + 1}: Needs at least Admission No, Name, and Class.`);
      continue;
    }

    const admissionNo = cols[0] || `JSS-${1000 + i}`;
    const name = cols[1];
    const studentClass = cols[2] || 'Grade 7 East';
    const rawGender = (cols[3] || 'Boys').toLowerCase();
    const gender: 'Boys' | 'Girls' =
      rawGender.startsWith('f') || rawGender.startsWith('g') ? 'Girls' : 'Boys';
    const dob = cols[4] || '2012-05-15';
    const guardianContact = cols[5] || '';
    const medicalNotes = cols[6] || 'None';
    const rawSports = (cols[7] || '')
      .split(/[;|/]/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    const sportsJoined: string[] = [];
    rawSports.forEach((token) => {
      const exact = sportByName.get(token);
      if (exact) {
        sportsJoined.push(exact);
      } else {
        for (const [k, id] of sportByName.entries()) {
          if (k.includes(token) || token.includes(k)) {
            sportsJoined.push(id);
            break;
          }
        }
      }
    });

    if (!name) {
      errors.push(`Row ${i + 1}: Missing student name.`);
      continue;
    }

    parsed.push({
      admissionNo,
      name,
      studentClass,
      gender,
      dob,
      guardianContact,
      medicalNotes,
      sportsJoined: Array.from(new Set(sportsJoined)),
    });
  }

  return { students: parsed, errors };
}

export function exportStudentsCSV(students: Student[], sports: Sport[]): string {
  const sportMap = new Map(sports.map((s) => [s.id, s.name]));
  const escape = (val: string) => {
    if (val.includes(',') || val.includes('"') || val.includes('\n')) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  };

  const headers = [
    'Admission No',
    'Name',
    'Class',
    'Gender',
    'DOB',
    'Guardian Contact',
    'Medical Notes',
    'Sports Joined',
  ];

  const rows = students.map((st) => {
    const sportNames = st.sportsJoined.map((id) => sportMap.get(id) || id).join('; ');
    return [
      escape(st.admissionNo),
      escape(st.name),
      escape(st.studentClass),
      escape(st.gender),
      escape(st.dob),
      escape(st.guardianContact),
      escape(st.medicalNotes),
      escape(sportNames),
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
