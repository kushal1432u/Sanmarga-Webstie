import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Check, Search, ToggleLeft, ToggleRight, Loader2, GripVertical } from 'lucide-react';
import api from '../../lib/api';
import ImageCropperModal from '../../components/ui/ImageCropperModal';

// --- Sortable Image List Component ---
const SortableImageList = ({ images, onChange }: { images: string[], onChange: (newImages: string[]) => void }) => {
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, idx: number) => {
    setDraggedIdx(idx);
    e.dataTransfer.effectAllowed = 'move';
    // Small delay to allow the drag image to be generated before styling the original
    setTimeout(() => {
      if (e.target instanceof HTMLElement) {
        e.target.style.opacity = '0.5';
      }
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setDraggedIdx(null);
    if (e.target instanceof HTMLElement) {
      e.target.style.opacity = '1';
    }
  };

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === idx) return;

    const newImages = [...images];
    const [draggedImage] = newImages.splice(draggedIdx, 1);
    newImages.splice(idx, 0, draggedImage);
    onChange(newImages);
  };

  return (
    <div className="flex gap-3 flex-wrap">
      {images.map((src, idx) => (
        <div
          key={`${src.substring(0, 30)}-${idx}`}
          draggable
          onDragStart={(e) => handleDragStart(e, idx)}
          onDragEnd={handleDragEnd}
          onDragOver={(e) => handleDragOver(e, idx)}
          onDrop={(e) => handleDrop(e, idx)}
          className={`relative group cursor-move w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${draggedIdx === idx ? 'border-indigo-500 shadow-lg' : 'border-slate-200'}`}
        >
          <img src={src} className="w-full h-full object-cover" alt="Preview" draggable={false} />
          
          {/* Delete button overlay */}
          <button
            type="button"
            onClick={() => {
              const newImages = [...images];
              newImages.splice(idx, 1);
              onChange(newImages);
            }}
            className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          
          {/* Number overlay */}
          <div className="absolute bottom-1 left-1 bg-black/60 text-white text-[10px] font-bold px-1.5 py-0.5 rounded backdrop-blur-sm pointer-events-none">
            {idx + 1}
          </div>
        </div>
      ))}
    </div>
  );
};


// ═══════════════════════════════════════════════════
// Generic Admin CRUD Table Component
// ═══════════════════════════════════════════════════

interface Column {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'number' | 'select' | 'boolean' | 'date' | 'file-or-text';
  options?: { value: string; label: string }[];
  multiple?: boolean;
  required?: boolean;
  placeholder?: string;
  width?: string;
  render?: (value: any, item: any) => React.ReactNode;
  bulkUpload?: boolean;
}

interface AdminCrudProps {
  title: string;
  subtitle: string;
  apiEndpoint: string;
  columns: Column[];
  icon: React.ReactNode;
}

export default function AdminCrud({ title, subtitle, apiEndpoint, columns, icon }: AdminCrudProps) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [croppingImage, setCroppingImage] = useState<{ src: string, colKey: string } | null>(null);
  const [draggedItemIdx, setDraggedItemIdx] = useState<number | null>(null);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/website/${apiEndpoint}?active=all`);
      setItems(data.data || []);
    } catch (err) {
      console.error('Failed to fetch:', err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [apiEndpoint]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const openCreateForm = () => {
    const defaults: any = {};
    columns.forEach(col => {
      if (col.type === 'number') defaults[col.key] = 0;
      else if (col.type === 'boolean') defaults[col.key] = false;
      else if (col.type === 'select' && col.options?.length) defaults[col.key] = col.options[0].value;
      else defaults[col.key] = '';
    });
    setFormData(defaults);
    setEditingItem(null);
    setShowForm(true);
  };

  const openEditForm = (item: any) => {
    const data: any = {};
    columns.forEach(col => {
      if (col.type === 'date' && item[col.key]) {
        data[col.key] = new Date(item[col.key]).toISOString().split('T')[0];
      } else {
        data[col.key] = item[col.key] ?? '';
      }
    });
    setFormData(data);
    setEditingItem(item);
    setShowForm(true);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      // Check for bulk upload
      const arrayKey = Object.keys(formData).find(k => {
        const col = columns.find(c => c.key === k);
        return Array.isArray(formData[k]) && formData[k].length > 0 && col?.bulkUpload;
      });
      
      if (!editingItem && arrayKey) {
        // Bulk creation: create a record for each image in the array
        const promises = formData[arrayKey].map((val: string) => {
          const payload = { ...formData, [arrayKey]: val };
          return api.post(`/website/${apiEndpoint}`, payload);
        });
        await Promise.all(promises);
      } else {
        // Single creation or update
        const payload = { ...formData };
        
        if (editingItem) {
          await api.put(`/website/${apiEndpoint}/${editingItem._id}`, payload);
        } else {
          await api.post(`/website/${apiEndpoint}`, payload);
        }
      }
      
      setShowForm(false);
      setEditingItem(null);
      fetchItems();
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/website/${apiEndpoint}/${id}`);
      setDeleteConfirm(null);
      fetchItems();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await api.patch(`/website/${apiEndpoint}/${id}/toggle`);
      fetchItems();
    } catch (err) {
      alert('Failed to toggle');
    }
  };

  const filteredItems = items.filter(item => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return columns.some(col =>
      String(item[col.key] || '').toLowerCase().includes(q)
    );
  });

  const visibleColumns = columns.filter(c => c.key !== 'order');
  const isReorderable = !searchQuery && columns.some(c => c.key === 'order');

  const handleRowDragStart = (e: React.DragEvent, idx: number) => {
    setDraggedItemIdx(idx);
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => {
      if (e.target instanceof HTMLElement) e.target.classList.add('opacity-40', 'bg-indigo-50');
    }, 0);
  };

  const handleRowDragEnd = (e: React.DragEvent) => {
    setDraggedItemIdx(null);
    if (e.target instanceof HTMLElement) e.target.classList.remove('opacity-40', 'bg-indigo-50');
  };

  const handleRowDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleRowDrop = async (e: React.DragEvent, dropIdx: number) => {
    e.preventDefault();
    if (draggedItemIdx === null || draggedItemIdx === dropIdx) return;
    
    const newItems = [...filteredItems];
    const [draggedItem] = newItems.splice(draggedItemIdx, 1);
    newItems.splice(dropIdx, 0, draggedItem);
    
    setItems(newItems);
    
    try {
      const promises = newItems.map((item, index) => {
        const newOrder = index + 1;
        if (item.order !== newOrder) {
           item.order = newOrder;
           return api.put(`/website/${apiEndpoint}/${item._id}`, { order: newOrder });
        }
        return Promise.resolve();
      });
      await Promise.all(promises);
    } catch (err) {
      console.error("Failed to update order", err);
      fetchItems();
    }
  };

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
            {icon}
            {title}
          </h1>
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        </div>
        <button
          onClick={openCreateForm}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add New
        </button>
      </motion.div>

      {/* Search */}
      <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white border border-slate-200 max-w-md shadow-sm">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder={`Search ${title.toLowerCase()}...`}
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="bg-transparent border-none outline-none text-sm text-slate-800 placeholder:text-slate-400 w-full"
        />
      </div>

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
            <p className="text-slate-500 text-sm">No {title.toLowerCase()} found</p>
            <button onClick={openCreateForm} className="text-indigo-400 text-sm mt-2 hover:underline">
              Add your first entry
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
                  {visibleColumns.slice(0, 4).map(col => (
                    <th key={col.key} className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {col.label}
                    </th>
                  ))}
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, idx) => (
                  <tr
                    key={item._id}
                    draggable={isReorderable}
                    onDragStart={(e) => isReorderable && handleRowDragStart(e, idx)}
                    onDragEnd={(e) => isReorderable && handleRowDragEnd(e)}
                    onDragOver={(e) => isReorderable && handleRowDragOver(e)}
                    onDrop={(e) => isReorderable && handleRowDrop(e, idx)}
                    className={`border-b border-slate-200 transition-colors ${isReorderable ? 'cursor-move hover:bg-slate-100' : 'hover:bg-slate-50'}`}
                  >
                    {visibleColumns.slice(0, 4).map((col, colIdx) => (
                      <td key={col.key} className="px-4 py-3 text-sm text-slate-700 max-w-[200px] truncate">
                        <div className="flex items-center gap-2">
                          {colIdx === 0 && isReorderable && (
                            <GripVertical className="w-4 h-4 text-slate-300 flex-shrink-0" />
                          )}
                          <span className="truncate">
                            {col.render ? col.render(item[col.key], item) : (
                              col.type === 'boolean' ? (item[col.key] ? 'Yes' : 'No') :
                              col.type === 'date' ? (item[col.key] ? new Date(item[col.key]).toLocaleDateString() : '—') :
                              String(item[col.key] || '—')
                            )}
                          </span>
                        </div>
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <button onClick={() => handleToggle(item._id)} className="transition-colors">
                        {item.isActive ? (
                          <ToggleRight className="w-6 h-6 text-emerald-500" />
                        ) : (
                          <ToggleLeft className="w-6 h-6 text-slate-300" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEditForm(item)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                        >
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
                          <button
                            onClick={() => setDeleteConfirm(item._id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
                          >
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

      {/* Total count */}
      <p className="text-xs text-slate-600">
        {filteredItems.length} of {items.length} entries
      </p>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowForm(false)}
              className="fixed inset-0 bg-black/60 z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[600px] md:max-h-[85vh] bg-white border border-slate-200 rounded-2xl z-[61] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
                <h2 className="text-lg font-bold text-slate-800">
                  {editingItem ? 'Edit' : 'Add New'} {title.replace(/^Manage\s+/i, '').replace(/s$/, '')}
                </h2>
                <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {columns.map(col => (
                  <div key={col.key}>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">
                      {col.label} {col.required && <span className="text-rose-500">*</span>}
                    </label>
                    {col.type === 'textarea' ? (
                      <textarea
                        value={formData[col.key] || ''}
                        onChange={e => setFormData({ ...formData, [col.key]: e.target.value })}
                        placeholder={col.placeholder || `Enter ${col.label.toLowerCase()}`}
                        rows={3}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:bg-white transition-colors resize-none"
                      />
                    ) : col.type === 'select' ? (
                      <select
                        value={formData[col.key] || ''}
                        onChange={e => setFormData({ ...formData, [col.key]: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white transition-colors"
                      >
                        {col.options?.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    ) : col.type === 'boolean' ? (
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, [col.key]: !formData[col.key] })}
                        className="flex items-center gap-2"
                      >
                        {formData[col.key] ? (
                          <ToggleRight className="w-8 h-8 text-emerald-500" />
                        ) : (
                          <ToggleLeft className="w-8 h-8 text-slate-300" />
                        )}
                        <span className="text-sm text-slate-600">{formData[col.key] ? 'Yes' : 'No'}</span>
                      </button>
                    ) : col.type === 'date' ? (
                      <input
                        type="date"
                        value={formData[col.key] || ''}
                        onChange={e => setFormData({ ...formData, [col.key]: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:bg-white transition-colors"
                      />
                    ) : col.type === 'file-or-text' ? (
                      <div className="space-y-2">
                        {formData[col.key] && !Array.isArray(formData[col.key]) && typeof formData[col.key] === 'string' && formData[col.key].trim() !== '' && (
                          <img src={formData[col.key]} className="h-24 w-auto rounded border border-slate-200 object-cover" alt="Preview" />
                        )}
                        {formData[col.key] && Array.isArray(formData[col.key]) && formData[col.key].length > 0 && (
                          <div className="mb-2">
                            <p className="text-xs text-slate-500 mb-2 font-medium">Drag to reorder images</p>
                            <SortableImageList 
                              images={formData[col.key]} 
                              onChange={(newImages) => setFormData({ ...formData, [col.key]: newImages })} 
                            />
                          </div>
                        )}
                        <input
                          type="text"
                          value={Array.isArray(formData[col.key]) ? '' : (formData[col.key] || '')}
                          onChange={e => setFormData({ ...formData, [col.key]: e.target.value })}
                          placeholder={col.placeholder || `Paste URL or select file${col.multiple ? 's' : ''}...`}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:bg-white transition-colors"
                        />
                        <input
                          type="file"
                          accept="image/*,video/*"
                          multiple={col.multiple}
                          onChange={e => {
                            const files = Array.from(e.target.files || []);
                            if (files.length === 0) return;
                            
                            if (files.length === 1) {
                              const reader = new FileReader();
                              reader.onload = (evt) => {
                                if (evt.target?.result) {
                                  setCroppingImage({ src: evt.target.result as string, colKey: col.key });
                                }
                              };
                              reader.readAsDataURL(files[0]);
                            } else {
                              // Multiple files
                              const promises = files.map(file => {
                                return new Promise<string>((resolve) => {
                                  const reader = new FileReader();
                                  reader.onload = (evt) => resolve(evt.target?.result as string);
                                  reader.readAsDataURL(file);
                                });
                              });
                              Promise.all(promises).then(results => {
                                const existing = Array.isArray(formData[col.key]) ? formData[col.key] : [];
                                setFormData({ ...formData, [col.key]: [...existing, ...results] });
                              });
                            }
                          }}
                          className="w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 cursor-pointer"
                        />
                      </div>
                    ) : (
                      <input
                        type={col.type === 'number' ? 'number' : 'text'}
                        value={formData[col.key] || ''}
                        onChange={e => setFormData({ ...formData, [col.key]: col.type === 'number' ? Number(e.target.value) : e.target.value })}
                        placeholder={col.placeholder || `Enter ${col.label.toLowerCase()}`}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-400 focus:bg-white transition-colors"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
                <button onClick={() => setShowForm(false)} className="btn-ghost">
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="btn-primary flex items-center gap-2"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editingItem ? 'Update' : 'Create'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {croppingImage && (
        <ImageCropperModal
          imageSrc={croppingImage.src}
          onCropComplete={(croppedBase64) => {
            setFormData({ ...formData, [croppingImage.colKey]: croppedBase64 });
            setCroppingImage(null);
          }}
          onCancel={() => setCroppingImage(null)}
          aspect={3/4}
        />
      )}
    </div>
  );
}
