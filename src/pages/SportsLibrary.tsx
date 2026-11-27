import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  Edit3,
  ExternalLink,
  Plus,
  Search,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { FieldDiagramType, Sport, VideoResource } from '../types';

interface SportsLibraryProps {
  sports: Sport[];
  isAdmin: boolean;
  onSaveSport: (sport: Sport) => void;
  onOpenFieldGuide: (sportId: string) => void;
}

const CATEGORIES: Array<'All' | Sport['category']> = [
  'All',
  'Field & Court',
  'Track & Field',
  'Racket & Bat',
  'Aquatics & Board',
];

const DIAGRAM_OPTIONS: Array<{ value: FieldDiagramType; label: string }> = [
  { value: 'football', label: 'Football Pitch' },
  { value: 'netball', label: 'Netball Court' },
  { value: 'volleyball', label: 'Volleyball Court' },
  { value: 'basketball', label: 'Basketball Court' },
  { value: 'handball', label: 'Handball Court' },
  { value: 'rugby', label: 'Rugby Pitch' },
  { value: 'hockey', label: 'Field Hockey Pitch' },
  { value: 'athletics', label: 'Athletics 400m Track' },
  { value: 'tennis', label: 'Lawn Tennis Court' },
  { value: 'table_tennis', label: 'Table Tennis Area' },
  { value: 'badminton', label: 'Badminton Court' },
  { value: 'cricket', label: 'Cricket Oval & Pitch' },
  { value: 'swimming', label: 'Swimming Pool (25m)' },
  { value: 'chess_draughts', label: 'Chess / Draughts Board' },
];

export const SportsLibrary: React.FC<SportsLibraryProps> = ({
  sports,
  isAdmin,
  onSaveSport,
  onOpenFieldGuide,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | Sport['category']>('All');
  const [selectedId, setSelectedId] = useState<string>(sports[0]?.id || '');
  const [editingSport, setEditingSport] = useState<Sport | null>(null);

  const filtered = sports.filter((s) => {
    const matchesCat = category === 'All' || s.category === category;
    const q = search.toLowerCase().trim();
    const matchesQuery =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.rulesSummary.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const activeSport =
    filtered.find((s) => s.id === selectedId) || filtered[0] || sports[0] || null;

  const openNewModal = () => {
    setEditingSport({
      id: `sport-${Date.now()}`,
      name: '',
      category: 'Field & Court',
      rulesSummary: '',
      teamSize: '',
      equipmentList: ['Match Ball', 'Cones', 'Whistle'],
      fieldDimensions: '',
      markingGuide: '',
      markingSteps: ['Measure boundary lines with 3-4-5 triangle method', 'Apply lime cleanly along string lines'],
      markingMaterials: ['Measuring Tape', 'Sisal Twine', 'Agricultural Lime'],
      diagramType: 'football',
      skills: ['Basic Technique', 'Passing / Accuracy', 'Footwork', 'Game Awareness'],
      positions: ['Player'],
      links: [
        {
          title: 'Coaching Drills (YouTube Shorts)',
          url: 'https://www.youtube.com/results?search_query=school+sports+drills+shorts',
          type: 'youtube_short',
        },
      ],
    });
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Kenyan School Sports Library</h2>
          <p className="text-sm text-slate-600">
            Rules, team sizes, equipment lists, court dimensions, and coaching video links.
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={openNewModal}
            className="min-h-[46px] rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 self-start"
          >
            <Plus className="h-4 w-4 text-amber-300" />
            Add Sport
          </button>
        )}
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sports (e.g., Football, Netball, Athletics)..."
            className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto pb-1 bg-slate-100 p-1 rounded-xl">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-white text-emerald-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Sport List */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-500">
              No matching sports found.
            </div>
          ) : (
            filtered.map((sport) => {
              const isSelected = activeSport?.id === sport.id;
              return (
                <button
                  key={sport.id}
                  onClick={() => setSelectedId(sport.id)}
                  className={`w-full min-h-[56px] px-4 py-3 text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-950 text-white'
                      : 'bg-white text-slate-900 hover:bg-emerald-50/60'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-sm">{sport.name}</div>
                    <div className={`text-xs mt-0.5 ${isSelected ? 'text-amber-300' : 'text-slate-500'}`}>
                      {sport.category} · {sport.teamSize}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Selected Sport Details */}
        <div className="lg:col-span-8">
          {activeSport ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="text-xs font-medium text-emerald-800">
                    {activeSport.category} · {activeSport.teamSize}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mt-0.5">
                    {activeSport.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    onClick={() => onOpenFieldGuide(activeSport.id)}
                    className="min-h-[42px] rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-950 hover:bg-emerald-100 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Compass className="h-4 w-4 text-emerald-800" />
                    View Field Diagram
                  </button>
                  {isAdmin && (
                    <button
                      onClick={() => setEditingSport(JSON.parse(JSON.stringify(activeSport)))}
                      className="min-h-[42px] rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-semibold text-emerald-950 hover:bg-amber-300 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <Edit3 className="h-4 w-4" />
                      Edit Sport
                    </button>
                  )}
                </div>
              </div>

              {/* Rules Summary */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-1.5">
                  <BookOpen className="h-4 w-4 text-emerald-800" />
                  Rules Summary (School / KSSSA Standard)
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeSport.rulesSummary}
                </p>
              </div>

              {/* Dimensions & Marking Guide */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Field / Court Dimensions</h4>
                  <p className="text-sm text-slate-700 leading-relaxed font-mono text-xs bg-slate-50 rounded-xl p-3 border border-slate-200">
                    {activeSport.fieldDimensions}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Quick Marking Summary</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeSport.markingGuide}
                  </p>
                </div>
              </div>

              {/* Equipment & Skills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">Required Equipment</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    {activeSport.equipmentList.map((eq, i) => (
                      <li key={i}>{eq}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">Core Coaching Skills</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                    {activeSport.skills.map((sk, i) => (
                      <li key={i}>{sk}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* YouTube Shorts & Google Links */}
              <div className="pt-2 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-3">
                  <Video className="h-4 w-4 text-amber-600" />
                  YouTube Shorts & Coaching Resources
                </h4>
                {activeSport.links.length === 0 ? (
                  <p className="text-xs text-slate-500">No resource links added yet.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeSport.links.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 hover:border-emerald-700 hover:bg-emerald-50/50 transition-colors flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 truncate">
                            {link.title}
                          </div>
                          <div className="text-[11px] text-emerald-800 mt-0.5">
                            {link.type === 'youtube_short' ? 'YouTube Shorts' : 'Google Guide'}
                          </div>
                        </div>
                        <ExternalLink className="h-4 w-4 text-slate-500 shrink-0" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Select a sport to inspect rules, equipment, and coaching links.
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Sport Modal (Admin) */}
      {editingSport && (
        <SportEditModal
          sport={editingSport}
          onClose={() => setEditingSport(null)}
          onSave={(updated) => {
            onSaveSport(updated);
            setSelectedId(updated.id);
            setEditingSport(null);
          }}
        />
      )}
    </div>
  );
};

interface SportEditModalProps {
  sport: Sport;
  onClose: () => void;
  onSave: (sport: Sport) => void;
}

const SportEditModal: React.FC<SportEditModalProps> = ({ sport, onClose, onSave }) => {
  const [form, setForm] = useState<Sport>(sport);
  const [equipmentText, setEquipmentText] = useState(sport.equipmentList.join(', '));
  const [skillsText, setSkillsText] = useState(sport.skills.join(', '));
  const [positionsText, setPositionsText] = useState(sport.positions.join(', '));

  const addLink = () => {
    setForm((prev) => ({
      ...prev,
      links: [...prev.links, { title: '', url: '', type: 'youtube_short' }],
    }));
  };

  const updateLink = (idx: number, patch: Partial<VideoResource>) => {
    setForm((prev) => ({
      ...prev,
      links: prev.links.map((l, i) => (i === idx ? { ...l, ...patch } : l)),
    }));
  };

  const removeLink = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      links: prev.links.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({
      ...form,
      name: form.name.trim(),
      equipmentList: equipmentText.split(',').map((s) => s.trim()).filter(Boolean),
      skills: skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      positions: positionsText.split(',').map((s) => s.trim()).filter(Boolean),
      links: form.links.filter((l) => l.title.trim() && l.url.trim()),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between bg-emerald-950 px-5 py-4 text-white">
          <h3 className="text-base font-bold">
            {sport.name ? `Edit ${sport.name}` : 'Add New School Sport'}
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Sport Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as Sport['category'] })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                <option value="Field & Court">Field & Court</option>
                <option value="Track & Field">Track & Field</option>
                <option value="Racket & Bat">Racket & Bat</option>
                <option value="Aquatics & Board">Aquatics & Board</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Team Size</label>
              <input
                type="text"
                value={form.teamSize}
                onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                placeholder="e.g., 7 a-side (Squad of 12)"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Field Diagram Template</label>
              <select
                value={form.diagramType}
                onChange={(e) => setForm({ ...form, diagramType: e.target.value as FieldDiagramType })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
              >
                {DIAGRAM_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Rules Summary</label>
            <textarea
              rows={3}
              value={form.rulesSummary}
              onChange={(e) => setForm({ ...form, rulesSummary: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Field / Court Dimensions</label>
              <input
                type="text"
                value={form.fieldDimensions}
                onChange={(e) => setForm({ ...form, fieldDimensions: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Marking Guide Summary</label>
              <input
                type="text"
                value={form.markingGuide}
                onChange={(e) => setForm({ ...form, markingGuide: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Equipment List (comma-separated)</label>
            <input
              type="text"
              value={equipmentText}
              onChange={(e) => setEquipmentText(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Assessment Skills (comma-separated)</label>
              <input
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Team Positions (comma-separated)</label>
              <input
                type="text"
                value={positionsText}
                onChange={(e) => setPositionsText(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-700">YouTube Shorts & Google Links</label>
              <button
                type="button"
                onClick={addLink}
                className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
              >
                + Add Link
              </button>
            </div>
            <div className="space-y-2">
              {form.links.map((l, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={l.title}
                    onChange={(e) => updateLink(idx, { title: e.target.value })}
                    placeholder="Resource title"
                    className="sm:col-span-5 min-h-[40px] rounded-lg border border-slate-300 px-2.5 text-xs"
                  />
                  <input
                    type="url"
                    value={l.url}
                    onChange={(e) => updateLink(idx, { url: e.target.value })}
                    placeholder="https://..."
                    className="sm:col-span-4 min-h-[40px] rounded-lg border border-slate-300 px-2.5 text-xs"
                  />
                  <select
                    value={l.type}
                    onChange={(e) => updateLink(idx, { type: e.target.value as VideoResource['type'] })}
                    className="sm:col-span-2 min-h-[40px] rounded-lg border border-slate-300 px-2 text-xs bg-white"
                  >
                    <option value="youtube_short">YT Short</option>
                    <option value="google_link">Google</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => removeLink(idx)}
                    className="sm:col-span-1 min-h-[40px] flex items-center justify-center text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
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
              Save Sport
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
