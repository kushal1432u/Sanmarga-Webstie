import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import api from "../../lib/api";
import { toast } from '../../components/ui/Toast';
import { motion } from 'framer-motion';

export default function ManageFacilities() {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: facilities = [], isLoading } = useQuery({
    queryKey: ['website-facilities'],
    queryFn: async () => {
      const { data } = await api.get('/website/facilities');
      return data.data;
    }
  });

  const createMutation = useMutation({
    mutationFn: (newData: any) => api.post('/website/facilities', newData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['website-facilities'] });
      toast('success', 'Facility created successfully');
      setIsModalOpen(false);
      setFormData({});
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string, data: any }) => api.put(`/website/facilities/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['website-facilities'] });
      toast('success', 'Facility updated successfully');
      setIsEditing(null);
      setIsModalOpen(false);
      setFormData({});
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/website/facilities/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['website-facilities'] });
      toast('success', 'Facility deleted successfully');
    }
  });

  const toggleActiveMutation = useMutation({
    mutationFn: (id: string) => api.patch(`/website/facilities/${id}/toggle`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['website-facilities'] });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      updateMutation.mutate({ id: isEditing, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const openEdit = (facility: any) => {
    setFormData(facility);
    setIsEditing(facility._id);
    setIsModalOpen(true);
  };

  const openCreate = () => {
    setFormData({});
    setIsEditing(null);
    setIsModalOpen(true);
  };

  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading facilities...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Facilities</h1>
          <p className="text-slate-600 text-sm">Add and edit images for the Facilities accordion.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Facility
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {facilities.map((facility: any) => (
          <div key={facility._id} className={`bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm transition-all ${!facility.isActive && 'opacity-60 grayscale'}`}>
            <div className="w-full h-40 bg-slate-100 relative group">
              {facility.image ? (
                <img src={facility.image} alt={facility.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button onClick={() => toggleActiveMutation.mutate(facility._id)} className="p-2 bg-white/20 hover:bg-white/40 text-white rounded-full">
                  {facility.isActive ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                <button onClick={() => openEdit(facility)} className="p-2 bg-white/20 hover:bg-white/40 text-white rounded-full">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => { if(window.confirm('Delete this facility?')) deleteMutation.mutate(facility._id) }} className="p-2 bg-white/20 hover:bg-red-500 text-white rounded-full">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <span className="inline-block px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded mb-2">{facility.category}</span>
              <h3 className="font-bold text-slate-800 tracking-wide uppercase">{facility.title}</h3>
              <p className="text-xs text-slate-500 mt-1">Order: {facility.order}</p>
            </div>
          </div>
        ))}
      </div>

      {facilities.length === 0 && !isLoading && (
        <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-xl border border-dashed border-slate-300">
          <p className="text-slate-500 text-lg mb-4">No facilities added yet.</p>
          <button
            onClick={openCreate}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Add your first facility
          </button>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-xl shadow-xl w-full max-w-xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">{isEditing ? 'Edit Facility' : 'Add Facility'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-5 overflow-y-auto">
              <form id="facilityForm" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Category (Tab Name)</label>
                    <input type="text" required value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="e.g. Campus Infrastructure" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                    <input type="text" required value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="e.g. CLASSROOM" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
                  <div className="flex gap-2">
                    <input type="url" required value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="https://..." />
                    {formData.image && (
                      <div className="w-10 h-10 rounded border border-slate-200 overflow-hidden shrink-0">
                        <img src={formData.image} className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Display Order</label>
                    <input type="number" value={formData.order || 0} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-5 border-t border-slate-100 flex justify-end gap-3 bg-slate-50 rounded-b-xl">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 rounded-lg transition-colors">Cancel</button>
              <button type="submit" form="facilityForm" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                <Save className="w-4 h-4" /> Save
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
