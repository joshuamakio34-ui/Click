import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Edit3,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { EquipmentCondition, EquipmentItem, Sport } from '../types';

interface EquipmentPageProps {
  equipment: EquipmentItem[];
  sports: Sport[];
  allSports: Sport[];
  onSaveItem: (item: EquipmentItem) => void;
  onDeleteItem: (id: string) => void;
  onPrintReport: (items: EquipmentItem[]) => void;
}

const CONDITIONS: EquipmentCondition[] = ['New', 'Good', 'Fair', 'Needs Repair', 'Damaged'];

export const EquipmentPage: React.FC<EquipmentPageProps> = ({
  equipment,
  sports,
  allSports,
  onSaveItem,
  onDeleteItem,
  onPrintReport,
}) => {
  const [sportFilter, setSportFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'low' | 'borrowed'>('all');
  const [editingItem, setEditingItem] = useState<EquipmentItem | null>(null);

  const sportMap = new Map(allSports.map((s) => [s.id, s]));

  const filtered = equipment.filter((item) => {
    const matchSport = sportFilter === 'All' || item.sportId === sportFilter;
    const isLow = item.quantity <= item.minStock;
    const isBorrowed = item.borrowedBy.trim() !== '';
    const matchStatus =
      statusFilter === 'all' ||
      (statusFilter === 'low' && isLow) ||
      (statusFilter === 'borrowed' && isBorrowed);
    return matchSport && matchStatus;
  });

  const lowStockCount = equipment.filter((e) => e.quantity <= e.minStock).length;
  const borrowedCount = equipment.filter((e) => e.borrowedBy.trim() !== '').length;

  const openNew = () => {
    setEditingItem({
      id: `eq-${Date.now()}`,
      sportId: sports[0]?.id || 'general',
      item: '',
      quantity: 5,
      minStock: 3,
      condition: 'Good',
      storageLocation: 'Sports Store',
      borrowedBy: '',
      returnDate: '',
    });
  };

  const handleMarkReturned = (item: EquipmentItem) => {
    onSaveItem({ ...item, borrowedBy: '', returnDate: '' });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Sports Equipment Inventory</h2>
          <p className="text-sm text-slate-600">
            Track quantities, condition, storage location, loans, and low-stock alerts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onPrintReport(filtered)}
            className="min-h-[44px] rounded-xl bg-amber-400 px-4 py-2 text-sm font-bold text-emerald-950 hover:bg-amber-300 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Printer className="h-4 w-4" />
            Print Inventory Report
          </button>
          <button
            onClick={openNew}
            className="min-h-[44px] rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4 text-amber-300" />
            Add Equipment
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <select
          value={sportFilter}
          onChange={(e) => setSportFilter(e.target.value)}
          className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-sm sm:w-56"
        >
          <option value="All">All Sports & General</option>
          <option value="general">General / First Aid</option>
          {sports.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start">
          <button
            onClick={() => setStatusFilter('all')}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              statusFilter === 'all' ? 'bg-white text-emerald-950 shadow-sm' : 'text-slate-600'
            }`}
          >
            All ({equipment.length})
          </button>
          <button
            onClick={() => setStatusFilter('low')}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              statusFilter === 'low' ? 'bg-white text-red-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            Low Stock ({lowStockCount})
          </button>
          <button
            onClick={() => setStatusFilter('borrowed')}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              statusFilter === 'borrowed' ? 'bg-white text-amber-800 shadow-sm' : 'text-slate-600'
            }`}
          >
            Borrowed ({borrowedCount})
          </button>
        </div>
      </div>

      {/* Inventory Table / Cards */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No equipment items match the selected filter.
          </div>
        ) : (
          <>
            {/* Mobile View */}
            <div className="divide-y divide-slate-100 md:hidden">
              {filtered.map((item) => {
                const isLow = item.quantity <= item.minStock;
                const sportName =
                  item.sportId === 'general'
                    ? 'General / First Aid'
                    : sportMap.get(item.sportId)?.name || item.sportId;
                return (
                  <div key={item.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs text-emerald-800 font-medium">{sportName}</div>
                        <div className="font-bold text-slate-900">{item.item}</div>
                      </div>
                      <div className="text-right font-mono tabular-nums">
                        <div className={`text-base font-bold ${isLow ? 'text-red-700' : 'text-slate-900'}`}>
                          Qty: {item.quantity}
                        </div>
                        {isLow && (
                          <div className="text-[11px] font-semibold text-red-700 flex items-center gap-1 justify-end">
                            <AlertTriangle className="h-3 w-3" /> Low (Min {item.minStock})
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-xs text-slate-600">
                      Condition: <strong className="text-slate-800">{item.condition}</strong> · Location: {item.storageLocation}
                    </div>

                    {item.borrowedBy && (
                      <div className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-2">
                        <span>
                          Borrowed by {item.borrowedBy} · Due {item.returnDate || 'TBD'}
                        </span>
                        <button
                          onClick={() => handleMarkReturned(item)}
                          className="font-semibold text-emerald-900 underline cursor-pointer"
                        >
                          Return
                        </button>
                      </div>
                    )}

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        onClick={() => setEditingItem({ ...item })}
                        className="min-h-[40px] rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700"
                      >
                        Edit / Issue
                      </button>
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
                    <th className="py-3 px-4">Sport</th>
                    <th className="py-3 px-4">Item</th>
                    <th className="py-3 px-4 text-right">Qty</th>
                    <th className="py-3 px-4">Stock Status</th>
                    <th className="py-3 px-4">Condition</th>
                    <th className="py-3 px-4">Storage Location</th>
                    <th className="py-3 px-4">Borrowed By / Return</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((item) => {
                    const isLow = item.quantity <= item.minStock;
                    const sportName =
                      item.sportId === 'general'
                        ? 'General / First Aid'
                        : sportMap.get(item.sportId)?.name || item.sportId;
                    return (
                      <tr key={item.id} className="hover:bg-emerald-50/40 transition-colors">
                        <td className="py-3 px-4 text-xs font-medium text-slate-600">{sportName}</td>
                        <td className="py-3 px-4 font-semibold text-slate-900">{item.item}</td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-slate-900">
                          {item.quantity}
                        </td>
                        <td className="py-3 px-4 text-xs">
                          {isLow ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                              <AlertTriangle className="h-3.5 w-3.5" />
                              Low Stock (Min {item.minStock})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-medium text-emerald-800">
                              <Check className="h-3.5 w-3.5" />
                              Adequate
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700">{item.condition}</td>
                        <td className="py-3 px-4 text-xs text-slate-700">{item.storageLocation}</td>
                        <td className="py-3 px-4 text-xs">
                          {item.borrowedBy ? (
                            <div className="flex items-center gap-2">
                              <span className="text-amber-900 font-medium">
                                {item.borrowedBy} ({item.returnDate || 'TBD'})
                              </span>
                              <button
                                onClick={() => handleMarkReturned(item)}
                                className="inline-flex items-center gap-1 text-emerald-800 font-semibold hover:underline cursor-pointer"
                                title="Mark as returned"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                                Return
                              </button>
                            </div>
                          ) : (
                            <span className="text-slate-400">In Store</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            onClick={() => setEditingItem({ ...item })}
                            className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg text-slate-600 hover:bg-slate-100 hover:text-emerald-900 cursor-pointer"
                            title="Edit item"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => onDeleteItem(item.id)}
                            className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700 cursor-pointer ml-1"
                            title="Delete item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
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

      {/* Add / Edit Equipment Modal */}
      {editingItem && (
        <EquipmentModal
          item={editingItem}
          sports={allSports}
          onClose={() => setEditingItem(null)}
          onSave={(updated) => {
            onSaveItem(updated);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
};

interface EquipmentModalProps {
  item: EquipmentItem;
  sports: Sport[];
  onClose: () => void;
  onSave: (item: EquipmentItem) => void;
}

const EquipmentModal: React.FC<EquipmentModalProps> = ({ item, sports, onClose, onSave }) => {
  const [form, setForm] = useState<EquipmentItem>(item);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.item.trim()) return;
    onSave({ ...form, item: form.item.trim() });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between bg-emerald-950 px-5 py-4 text-white">
          <h3 className="text-base font-bold">
            {item.item ? `Update Equipment: ${item.item}` : 'Add Equipment Item'}
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Item Name</label>
              <input
                type="text"
                value={form.item}
                onChange={(e) => setForm({ ...form, item: e.target.value })}
                placeholder="e.g., Size 5 Match Footballs"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Sport</label>
              <select
                value={form.sportId}
                onChange={(e) => setForm({ ...form, sportId: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                <option value="general">General / First Aid</option>
                {sports.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Condition</label>
              <select
                value={form.condition}
                onChange={(e) => setForm({ ...form, condition: e.target.value as EquipmentCondition })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                {CONDITIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Quantity in Stock</label>
              <input
                type="number"
                min={0}
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: Math.max(0, Number(e.target.value)) })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Low-Stock Warning At</label>
              <input
                type="number"
                min={0}
                value={form.minStock}
                onChange={(e) => setForm({ ...form, minStock: Math.max(0, Number(e.target.value)) })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Storage Location</label>
              <input
                type="text"
                value={form.storageLocation}
                onChange={(e) => setForm({ ...form, storageLocation: e.target.value })}
                placeholder="e.g., Sports Store Rack A1"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Borrowed By (leave blank if in store)</label>
              <input
                type="text"
                value={form.borrowedBy}
                onChange={(e) => setForm({ ...form, borrowedBy: e.target.value })}
                placeholder="Coach or team name"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Expected Return Date</label>
              <input
                type="date"
                value={form.returnDate}
                onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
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
              Save Equipment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
