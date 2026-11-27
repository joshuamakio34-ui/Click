import React, { useState } from 'react';
import {
  Download,
  Edit3,
  FileSpreadsheet,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Gender, Sport, Student } from '../types';
import {
  calculateAge,
  downloadTextFile,
  exportStudentsCSV,
  parseStudentsCSV,
} from '../utils/storage';

interface StudentsPageProps {
  students: Student[];
  sports: Sport[];
  allSports: Sport[];
  isAdmin: boolean;
  onSaveStudent: (student: Student) => void;
  onImportStudents: (newStudents: Omit<Student, 'id'>[]) => void;
  onDeleteStudent: (id: string) => void;
}

export const StudentsPage: React.FC<StudentsPageProps> = ({
  students,
  sports,
  allSports,
  isAdmin,
  onSaveStudent,
  onImportStudents,
  onDeleteStudent,
}) => {
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState<'All' | Gender>('All');
  const [classFilter, setClassFilter] = useState('All');
  const [sportFilter, setSportFilter] = useState('All');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [showCsvModal, setShowCsvModal] = useState(false);

  const sportMap = new Map(allSports.map((s) => [s.id, s]));
  const classOptions = Array.from(new Set(students.map((s) => s.studentClass))).sort();

  const filtered = students.filter((st) => {
    const q = search.toLowerCase().trim();
    const matchQuery =
      !q ||
      st.name.toLowerCase().includes(q) ||
      st.admissionNo.toLowerCase().includes(q) ||
      st.studentClass.toLowerCase().includes(q);
    const matchGender = genderFilter === 'All' || st.gender === genderFilter;
    const matchClass = classFilter === 'All' || st.studentClass === classFilter;
    const matchSport = sportFilter === 'All' || st.sportsJoined.includes(sportFilter);
    return matchQuery && matchGender && matchClass && matchSport;
  });

  const openAddModal = () => {
    setEditingStudent({
      id: `stu-${Date.now()}`,
      admissionNo: '',
      name: '',
      studentClass: 'Grade 7 East',
      gender: 'Boys',
      dob: '2012-06-15',
      guardianContact: '',
      medicalNotes: 'None',
      sportsJoined: sports[0] ? [sports[0].id] : [],
    });
  };

  const handleExportCSV = () => {
    const csv = exportStudentsCSV(filtered, allSports);
    downloadTextFile('mango_students.csv', csv, 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Students & Athletes Directory</h2>
          <p className="text-sm text-slate-600">
            Manage admission numbers, classes, guardian contacts, medical notes, and sports joined.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowCsvModal(true)}
            className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Upload className="h-4 w-4 text-emerald-800" />
            Import CSV
          </button>
          <button
            onClick={handleExportCSV}
            className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Download className="h-4 w-4 text-emerald-800" />
            Export CSV
          </button>
          <button
            onClick={openAddModal}
            className="min-h-[44px] rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4 text-amber-300" />
            Add Student
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <div className="relative lg:col-span-5">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by admission no or student name..."
            className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm focus:border-emerald-700 focus:outline-none"
          />
        </div>

        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="lg:col-span-2 min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-sm"
        >
          <option value="All">All Classes</option>
          {classOptions.map((cls) => (
            <option key={cls} value={cls}>
              {cls}
            </option>
          ))}
        </select>

        <select
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value as 'All' | Gender)}
          className="lg:col-span-2 min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-sm"
        >
          <option value="All">All Genders</option>
          <option value="Boys">Boys</option>
          <option value="Girls">Girls</option>
        </select>

        <select
          value={sportFilter}
          onChange={(e) => setSportFilter(e.target.value)}
          className="lg:col-span-3 min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-sm"
        >
          <option value="All">All Sports</option>
          {sports.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Students Table (Desktop) & Cards (Mobile) */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No students match the current filters.
          </div>
        ) : (
          <>
            {/* Mobile View */}
            <div className="divide-y divide-slate-100 md:hidden">
              {filtered.map((st) => {
                const age = calculateAge(st.dob);
                return (
                  <div key={st.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-slate-900">{st.name}</div>
                        <div className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                          {st.admissionNo} · {st.studentClass} · {st.gender}
                          {age !== null ? ` · ${age} yrs` : ''}
                        </div>
                      </div>
                      <button
                        onClick={() => setEditingStudent(JSON.parse(JSON.stringify(st)))}
                        className="min-h-[40px] min-w-[40px] rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                        aria-label={`Edit ${st.name}`}
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-xs text-slate-700">
                      Sports: {st.sportsJoined.map((id) => sportMap.get(id)?.name || id).join(', ') || 'None'}
                    </div>
                    <div className="text-xs text-slate-500">
                      Guardian: <span className="font-mono">{st.guardianContact || '-'}</span>
                      {st.medicalNotes && st.medicalNotes !== 'None' && (
                        <span className="text-amber-800 font-medium"> · Medical: {st.medicalNotes}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Adm No.</th>
                    <th className="py-3 px-4">Student Name</th>
                    <th className="py-3 px-4">Class</th>
                    <th className="py-3 px-4">Gender / Age</th>
                    <th className="py-3 px-4">Sports Joined</th>
                    <th className="py-3 px-4">Guardian Contact</th>
                    <th className="py-3 px-4">Medical Notes</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((st) => {
                    const age = calculateAge(st.dob);
                    return (
                      <tr key={st.id} className="hover:bg-emerald-50/40 transition-colors">
                        <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-700">
                          {st.admissionNo}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-900">{st.name}</td>
                        <td className="py-3 px-4 text-slate-700">{st.studentClass}</td>
                        <td className="py-3 px-4 text-slate-700 font-mono text-xs tabular-nums">
                          {st.gender}{age !== null ? ` · ${age} yrs` : ''}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700 max-w-xs">
                          {st.sportsJoined.map((id) => sportMap.get(id)?.name || id).join(', ') || '-'}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-700">
                          {st.guardianContact || '-'}
                        </td>
                        <td className="py-3 px-4 text-xs">
                          {st.medicalNotes && st.medicalNotes !== 'None' && st.medicalNotes !== 'Cleared' ? (
                            <span className="font-semibold text-amber-800">{st.medicalNotes}</span>
                          ) : (
                            <span className="text-slate-500">{st.medicalNotes || 'None'}</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            onClick={() => setEditingStudent(JSON.parse(JSON.stringify(st)))}
                            className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg text-slate-600 hover:bg-slate-100 hover:text-emerald-900 cursor-pointer"
                            title="Edit student"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          {isAdmin && (
                            <button
                              onClick={() => onDeleteStudent(st.id)}
                              className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700 cursor-pointer ml-1"
                              title="Remove student"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Add / Edit Student Modal */}
      {editingStudent && (
        <StudentFormModal
          student={editingStudent}
          sports={allSports}
          onClose={() => setEditingStudent(null)}
          onSave={(updated) => {
            onSaveStudent(updated);
            setEditingStudent(null);
          }}
        />
      )}

      {/* CSV Import Modal */}
      {showCsvModal && (
        <CsvImportModal
          sports={allSports}
          onClose={() => setShowCsvModal(false)}
          onImport={(list) => {
            onImportStudents(list);
            setShowCsvModal(false);
          }}
        />
      )}
    </div>
  );
};

interface StudentFormModalProps {
  student: Student;
  sports: Sport[];
  onClose: () => void;
  onSave: (student: Student) => void;
}

const StudentFormModal: React.FC<StudentFormModalProps> = ({
  student,
  sports,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<Student>(student);

  const toggleSport = (sportId: string) => {
    setForm((prev) => {
      const exists = prev.sportsJoined.includes(sportId);
      return {
        ...prev,
        sportsJoined: exists
          ? prev.sportsJoined.filter((id) => id !== sportId)
          : [...prev.sportsJoined, sportId],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.admissionNo.trim()) return;
    onSave({ ...form, name: form.name.trim(), admissionNo: form.admissionNo.trim() });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between bg-emerald-950 px-5 py-4 text-white">
          <h3 className="text-base font-bold">
            {student.name ? `Edit Student: ${student.name}` : 'Add New Student'}
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Admission No.</label>
              <input
                type="text"
                value={form.admissionNo}
                onChange={(e) => setForm({ ...form, admissionNo: e.target.value })}
                placeholder="e.g., JSS/26/001"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Peter Kamau Mwangi"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Class / Stream</label>
              <input
                type="text"
                value={form.studentClass}
                onChange={(e) => setForm({ ...form, studentClass: e.target.value })}
                placeholder="e.g., Grade 8 East"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value as Gender })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Birth</label>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Guardian Phone Contact</label>
              <input
                type="text"
                value={form.guardianContact}
                onChange={(e) => setForm({ ...form, guardianContact: e.target.value })}
                placeholder="e.g., 0722 123 456"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Medical Notes</label>
            <input
              type="text"
              value={form.medicalNotes}
              onChange={(e) => setForm({ ...form, medicalNotes: e.target.value })}
              placeholder="e.g., Mild asthma (inhaler), None"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">Sports Joined</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {sports.map((sp) => {
                const checked = form.sportsJoined.includes(sp.id);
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
              Save Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface CsvImportModalProps {
  sports: Sport[];
  onClose: () => void;
  onImport: (students: Omit<Student, 'id'>[]) => void;
}

const SAMPLE_CSV = `Admission No,Name,Class,Gender,DOB,Guardian Contact,Medical Notes,Sports Joined
JSS/26/201,Brian Kiptoo Korir,Grade 7 East,Boys,2013-04-12,0722 998 112,None,Football; Athletics
JSS/26/202,Faith Wanjiru Ndegwa,Grade 8 West,Girls,2012-08-21,0711 450 223,None,Netball; Volleyball`;

const CsvImportModal: React.FC<CsvImportModalProps> = ({ sports, onClose, onImport }) => {
  const [csvText, setCsvText] = useState('');
  const [errors, setErrors] = useState<string[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCsvText(String(reader.result || ''));
    };
    reader.readAsText(file);
  };

  const handleImport = () => {
    const res = parseStudentsCSV(csvText, sports);
    if (res.errors.length > 0 && res.students.length === 0) {
      setErrors(res.errors);
      return;
    }
    setErrors(res.errors);
    if (res.students.length > 0) {
      onImport(res.students);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between bg-emerald-950 px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-amber-300" />
            <h3 className="text-base font-bold">Import Students from CSV</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            Columns order: <strong>Admission No, Name, Class, Gender, DOB (YYYY-MM-DD), Guardian Contact, Medical Notes, Sports Joined</strong> (separate multiple sports with semicolons <code className="font-mono">;</code>).
          </p>

          <div className="flex flex-wrap gap-2">
            <label className="min-h-[42px] rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-950 hover:bg-emerald-100 inline-flex items-center gap-2 cursor-pointer">
              <Upload className="h-4 w-4" />
              Choose CSV File
              <input type="file" accept=".csv,text/csv" onChange={handleFileUpload} className="hidden" />
            </label>
            <button
              type="button"
              onClick={() => downloadTextFile('students_import_template.csv', SAMPLE_CSV, 'text/csv;charset=utf-8')}
              className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download Template
            </button>
            <button
              type="button"
              onClick={() => setCsvText(SAMPLE_CSV)}
              className="min-h-[42px] rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
            >
              Paste Sample Rows
            </button>
          </div>

          <textarea
            rows={7}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            placeholder="Paste CSV rows here..."
            className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs text-slate-800"
          />

          {errors.length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 space-y-1">
              {errors.map((err, i) => (
                <div key={i}>{err}</div>
              ))}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleImport}
              disabled={!csvText.trim()}
              className="min-h-[44px] rounded-xl bg-emerald-900 px-5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-40 cursor-pointer"
            >
              Import Students
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
