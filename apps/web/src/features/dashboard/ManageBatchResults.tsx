import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileBarChart, Plus, Pencil, Trash2, X, Check, Search, ToggleLeft, ToggleRight, Loader2 } from 'lucide-react';
import api from '../../lib/api';
import { toast } from '../../components/ui/Toast';

export default function ManageBatchResults() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/website/batch-results?active=all');
      setItems(data.data || []);
    } catch (err) {
      console.error('Failed to fetch:', err);
      toast('error', 'Failed to fetch batch results');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreateForm = () => {
    setFormData({
      year: '',
      examType: 'II PUC',
      totalStudents: 0,
      distinctions: 0,
      above95: 0,
      above90: 0,
      stateRanks: [],
      centums: [],
      isActive: true
    });
    setEditingItem(null);
    setShowForm(true);
  };

  const openEditForm = (item: any) => {
    setFormData({ ...item });
    setEditingItem(item);
    setShowForm(true);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      if (editingItem) {
        await api.put(`/website/batch-results/${editingItem._id}`, formData);
        toast('success', 'Updated successfully');
      } else {
        await api.post(`/website/batch-results`, formData);
        toast('success', 'Created successfully');
      }
      setShowForm(false);
      setEditingItem(null);
      fetchItems();
    } catch (err: any) {
      toast('error', err.response?.data?.error?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/website/batch-results/${id}`);
      setDeleteConfirm(null);
      toast('success', 'Deleted successfully');
      fetchItems();
    } catch (err) {
      toast('error', 'Failed to delete');
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await api.patch(`/website/batch-results/${id}/toggle`);
      fetchItems();
    } catch (err) {
      toast('error', 'Failed to toggle status');
    }
  };

  const filteredItems = items.filter(item => 
    item.year?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.examType?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)' }}>
            <FileBarChart className="w-6 h-6 text-indigo-400" />
            Manage Batch Results
          </h1>
          <p className="text-sm text-slate-500 mt-1">Configure aggregate stats, ranks, and centums for academic years</p>
        </div>
        <button onClick={openCreateForm} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Batch Result
        </button>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="neo-card overflow-hidden"
      >
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-500 text-sm">No batch results found</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Year</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Exam Type</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Total Students</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Distinctions</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item._id} className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="px-4 py-3 text-sm text-slate-700 font-bold">{item.year}</td>
                    <td className="px-4 py-3 text-sm text-slate-700">
                      <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-xs">{item.examType}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700">{item.totalStudents}</td>
                    <td className="px-4 py-3 text-sm text-slate-700">{item.distinctions}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleToggle(item._id)} className="transition-colors">
                        {item.isActive ? <ToggleRight className="w-6 h-6 text-emerald-500" /> : <ToggleLeft className="w-6 h-6 text-slate-400" />}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEditForm(item)} className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50">
                          <Pencil className="w-4 h-4" />
                        </button>
                        {deleteConfirm === item._id ? (
                          <div className="flex items-center gap-1">
                            <button onClick={() => handleDelete(item._id)} className="p-1.5 rounded-lg text-rose-500 bg-rose-50">
                              <Check className="w-4 h-4" />
                            </button>
                            <button onClick={() => setDeleteConfirm(null)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button onClick={() => setDeleteConfirm(item._id)} className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-[60]" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[800px] md:max-h-[85vh] bg-white border border-slate-200 rounded-2xl z-[61] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
                <h2 className="text-lg font-bold text-slate-800">{editingItem ? 'Edit Batch Result' : 'Add Batch Result'}</h2>
                <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-8">
                
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Academic Year *</label>
                    <input type="text" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} placeholder="e.g. 2024-25" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Exam Type *</label>
                    <select value={formData.examType} onChange={e => setFormData({...formData, examType: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white">
                      <option value="I PUC">I PUC</option>
                      <option value="II PUC">II PUC</option>
                    </select>
                  </div>
                </div>

                {/* Overall Stats */}
                <div>
                  <h3 className="text-sm font-bold text-indigo-600 mb-3 border-b border-slate-200 pb-2">Overall Statistics</h3>
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Total Students</label>
                      <input type="number" value={formData.totalStudents} onChange={e => setFormData({...formData, totalStudents: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-sm text-slate-800 focus:bg-white outline-none focus:border-indigo-400" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">Distinctions</label>
                      <input type="number" value={formData.distinctions} onChange={e => setFormData({...formData, distinctions: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-sm text-slate-800 focus:bg-white outline-none focus:border-indigo-400" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">&gt; 95% Count</label>
                      <input type="number" value={formData.above95} onChange={e => setFormData({...formData, above95: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-sm text-slate-800 focus:bg-white outline-none focus:border-indigo-400" />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-600 mb-1">&gt; 90% Count</label>
                      <input type="number" value={formData.above90} onChange={e => setFormData({...formData, above90: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-sm text-slate-800 focus:bg-white outline-none focus:border-indigo-400" />
                    </div>
                  </div>
                </div>

                {/* State Ranks */}
                <div>
                  <div className="flex justify-between items-center mb-3 border-b border-slate-200 pb-2">
                    <h3 className="text-sm font-bold text-indigo-600">State Ranks</h3>
                    <button type="button" onClick={() => setFormData({...formData, stateRanks: [...(formData.stateRanks || []), { rank: 1, marks: 0, noOfStudents: 1 }]})} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded hover:bg-indigo-100 transition border border-indigo-200">
                      + Add Rank
                    </button>
                  </div>
                  {(!formData.stateRanks || formData.stateRanks.length === 0) && <p className="text-xs text-slate-500">No state ranks added.</p>}
                  <div className="space-y-2">
                    {(formData.stateRanks || []).map((rank: any, idx: number) => (
                      <div key={idx} className="flex gap-3 items-center">
                        <input type="number" placeholder="Rank (e.g. 2)" value={rank.rank} onChange={e => { const newR = [...formData.stateRanks]; newR[idx].rank = Number(e.target.value); setFormData({...formData, stateRanks: newR}); }} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white" />
                        <input type="number" placeholder="Marks (e.g. 597)" value={rank.marks} onChange={e => { const newR = [...formData.stateRanks]; newR[idx].marks = Number(e.target.value); setFormData({...formData, stateRanks: newR}); }} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white" />
                        <input type="number" placeholder="# Students" value={rank.noOfStudents} onChange={e => { const newR = [...formData.stateRanks]; newR[idx].noOfStudents = Number(e.target.value); setFormData({...formData, stateRanks: newR}); }} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white" />
                        <button type="button" onClick={() => { const newR = formData.stateRanks.filter((_:any, i:number) => i !== idx); setFormData({...formData, stateRanks: newR}); }} className="p-1 text-rose-500 hover:bg-rose-50 rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Centums */}
                <div>
                  <div className="flex justify-between items-center mb-3 border-b border-slate-200 pb-2">
                    <h3 className="text-sm font-bold text-indigo-600">Centums (100/100)</h3>
                    <button type="button" onClick={() => setFormData({...formData, centums: [...(formData.centums || []), { subject: '', count: 1 }]})} className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded hover:bg-indigo-100 border border-indigo-200 transition">
                      + Add Centum
                    </button>
                  </div>
                  {(!formData.centums || formData.centums.length === 0) && <p className="text-xs text-slate-500">No centums added.</p>}
                  <div className="space-y-2">
                    {(formData.centums || []).map((centum: any, idx: number) => (
                      <div key={idx} className="flex gap-3 items-center">
                        <input type="text" placeholder="Subject (e.g. Mathematics)" value={centum.subject} onChange={e => { const newC = [...formData.centums]; newC[idx].subject = e.target.value; setFormData({...formData, centums: newC}); }} className="w-2/3 bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white" />
                        <input type="number" placeholder="Count" value={centum.count} onChange={e => { const newC = [...formData.centums]; newC[idx].count = Number(e.target.value); setFormData({...formData, centums: newC}); }} className="w-1/3 bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white" />
                        <button type="button" onClick={() => { const newC = formData.centums.filter((_:any, i:number) => i !== idx); setFormData({...formData, centums: newC}); }} className="p-1 text-rose-500 hover:bg-rose-50 rounded"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
                <button onClick={() => setShowForm(false)} className="btn-ghost">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />} {editingItem ? 'Update' : 'Save'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
