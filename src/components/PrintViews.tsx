import React from 'react';
import { Printer, X } from 'lucide-react';
import { EquipmentItem, SchoolSettings, Sport, Student, Team, UserAccount } from '../types';
import { FieldDiagramSVG } from './FieldDiagrams';

export type PrintPayload =
  | { kind: 'team_sheet'; team: Team }
  | { kind: 'equipment_report'; items: EquipmentItem[] }
  | { kind: 'field_guide'; sport: Sport };

interface PrintPreviewModalProps {
  payload: PrintPayload;
  settings: SchoolSettings;
  sports: Sport[];
  students: Student[];
  users: UserAccount[];
  onClose: () => void;
}

export const PrintPreviewModal: React.FC<PrintPreviewModalProps> = ({
  payload,
  settings,
  sports,
  students,
  users,
  onClose,
}) => {
  const sportMap = new Map(sports.map((s) => [s.id, s]));
  const studentMap = new Map(students.map((st) => [st.id, st]));
  const userMap = new Map(users.map((u) => [u.id, u]));
  const today = new Date().toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 print:p-0 print:bg-white print:static">
      <div className="mx-auto max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl print-sheet overflow-hidden">
        {/* Screen-only toolbar */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-slate-200 bg-emerald-950 px-5 py-3.5 text-white">
          <div className="text-sm font-semibold">
            Print Preview — Ready for A4 Paper or Save as PDF
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-emerald-950 hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg border border-white/25 p-2 text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close print preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-10 text-slate-900">
          {/* Official School Header */}
          <div className="border-b-2 border-emerald-900 pb-4 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
                {settings.county} · {settings.subCounty}
              </div>
              <h1 className="text-2xl font-bold text-slate-950 mt-0.5">
                {settings.schoolName}
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                Sports Department · {settings.motto}
              </p>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-600 font-mono tabular-nums">
              <div>{settings.currentTerm}, {settings.academicYear}</div>
              <div>Printed: {today}</div>
            </div>
          </div>

          {payload.kind === 'team_sheet' && (() => {
            const { team } = payload;
            const sport = sportMap.get(team.sportId);
            const coach = userMap.get(team.coachId);
            const captain = studentMap.get(team.captainId);

            return (
              <div>
                <div className="mb-5">
                  <h2 className="text-xl font-bold text-emerald-950">
                    Official Team Sheet: {team.name}
                  </h2>
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                    <div>
                      <div className="text-slate-500">Sport</div>
                      <div className="font-semibold text-slate-900">{sport?.name || team.sportId}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Category</div>
                      <div className="font-semibold text-slate-900">{team.ageGroup} · {team.gender}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Team Coach</div>
                      <div className="font-semibold text-slate-900">{coach?.name || 'Sports Teacher'}</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Team Captain</div>
                      <div className="font-semibold text-slate-900">{captain?.name || 'Not assigned'}</div>
                    </div>
                  </div>
                </div>

                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-y border-slate-300 bg-emerald-950 text-white">
                      <th className="py-2.5 px-2.5 font-semibold">#</th>
                      <th className="py-2.5 px-2.5 font-semibold">Adm No.</th>
                      <th className="py-2.5 px-2.5 font-semibold">Player Name</th>
                      <th className="py-2.5 px-2.5 font-semibold">Class</th>
                      <th className="py-2.5 px-2.5 font-semibold">Position / Jersey</th>
                      <th className="py-2.5 px-2.5 font-semibold">Guardian Contact</th>
                      <th className="py-2.5 px-2.5 font-semibold">Medical Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {team.players.map((tp, idx) => {
                      const stu = studentMap.get(tp.studentId);
                      const isCaptain = tp.studentId === team.captainId;
                      return (
                        <tr key={tp.studentId} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                          <td className="py-2 px-2.5 font-mono tabular-nums">{idx + 1}</td>
                          <td className="py-2 px-2.5 font-mono tabular-nums">{stu?.admissionNo || '-'}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-900">
                            {stu?.name || 'Unknown'} {isCaptain ? '(C)' : ''}
                          </td>
                          <td className="py-2 px-2.5">{stu?.studentClass || '-'}</td>
                          <td className="py-2 px-2.5">
                            {tp.position}{tp.jerseyNo ? ` · #${tp.jerseyNo}` : ''}
                          </td>
                          <td className="py-2 px-2.5 font-mono tabular-nums">{stu?.guardianContact || '-'}</td>
                          <td className="py-2 px-2.5 text-slate-700">{stu?.medicalNotes || 'None'}</td>
                        </tr>
                      );
                    })}
                    {team.players.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-6 text-center text-slate-500">
                          No players selected in this team yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4 text-xs">
                  <div className="border-t border-slate-400 pt-2">
                    <div className="font-semibold">Team Coach Signature & Date</div>
                    <div className="text-slate-500 mt-0.5">{coach?.name || ''} · {coach?.tscNumber || ''}</div>
                  </div>
                  <div className="border-t border-slate-400 pt-2">
                    <div className="font-semibold">Sports Master / Mistress</div>
                    <div className="text-slate-500 mt-0.5">Verification & Stamp</div>
                  </div>
                  <div className="border-t border-slate-400 pt-2">
                    <div className="font-semibold">Headteacher / Principal</div>
                    <div className="text-slate-500 mt-0.5">Travel & Eligibility Approval</div>
                  </div>
                </div>
              </div>
            );
          })()}

          {payload.kind === 'equipment_report' && (() => {
            const { items } = payload;
            const lowStockCount = items.filter((i) => i.quantity <= i.minStock).length;
            const borrowedCount = items.filter((i) => i.borrowedBy.trim() !== '').length;

            return (
              <div>
                <h2 className="text-xl font-bold text-emerald-950 mb-1">
                  Sports Equipment Inventory Report
                </h2>
                <p className="text-xs text-slate-600 mb-4">
                  Total Items Listed: {items.length} · Low-Stock Alerts: {lowStockCount} · Currently Borrowed: {borrowedCount}
                </p>

                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-y border-slate-300 bg-emerald-950 text-white">
                      <th className="py-2.5 px-2.5 font-semibold">Sport</th>
                      <th className="py-2.5 px-2.5 font-semibold">Item</th>
                      <th className="py-2.5 px-2.5 font-semibold text-right">Qty</th>
                      <th className="py-2.5 px-2.5 font-semibold">Stock Status</th>
                      <th className="py-2.5 px-2.5 font-semibold">Condition</th>
                      <th className="py-2.5 px-2.5 font-semibold">Storage Location</th>
                      <th className="py-2.5 px-2.5 font-semibold">Borrowed By / Return</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {items.map((item, idx) => {
                      const isLow = item.quantity <= item.minStock;
                      const sportName =
                        item.sportId === 'general'
                          ? 'General / All'
                          : sportMap.get(item.sportId)?.name || item.sportId;
                      return (
                        <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}>
                          <td className="py-2 px-2.5">{sportName}</td>
                          <td className="py-2 px-2.5 font-semibold text-slate-900">{item.item}</td>
                          <td className="py-2 px-2.5 text-right font-mono tabular-nums font-semibold">
                            {item.quantity}
                          </td>
                          <td className="py-2 px-2.5">
                            {isLow ? (
                              <span className="font-semibold text-red-700">LOW (Min {item.minStock})</span>
                            ) : (
                              <span className="text-emerald-800">Adequate</span>
                            )}
                          </td>
                          <td className="py-2 px-2.5">{item.condition}</td>
                          <td className="py-2 px-2.5">{item.storageLocation}</td>
                          <td className="py-2 px-2.5">
                            {item.borrowedBy ? `${item.borrowedBy} (${item.returnDate || 'TBD'})` : 'In Store'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 text-xs">
                  <div className="border-t border-slate-400 pt-2">
                    <div className="font-semibold">Sports Teacher / Storekeeper Signature</div>
                  </div>
                  <div className="border-t border-slate-400 pt-2">
                    <div className="font-semibold">Principal / Deputy Principal Audit</div>
                  </div>
                </div>
              </div>
            );
          })()}

          {payload.kind === 'field_guide' && (() => {
            const { sport } = payload;
            return (
              <div>
                <h2 className="text-xl font-bold text-emerald-950">
                  Field Marking Guide: {sport.name}
                </h2>
                <p className="text-xs text-slate-600 mt-1 mb-4">
                  Official Dimensions: {sport.fieldDimensions}
                </p>

                <div className="mb-5">
                  <FieldDiagramSVG type={sport.diagramType} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
                  <div>
                    <h3 className="font-bold text-emerald-950 text-sm mb-2">Materials Needed</h3>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700">
                      {sport.markingMaterials.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:col-span-2">
                    <h3 className="font-bold text-emerald-950 text-sm mb-2">Step-by-Step Marking Instructions</h3>
                    <ol className="list-decimal pl-4 space-y-1.5 text-slate-700">
                      {sport.markingSteps.map((st, i) => (
                        <li key={i}>{st}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
