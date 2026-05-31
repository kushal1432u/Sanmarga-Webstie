import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit2, Trash2, Save, X, Image as ImageIcon } from 'lucide-react';
import api from '../../lib/api';
import { toast } from '../../components/ui/Toast';
import { motion } from 'framer-motion';

export default function ManageCourses() {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['website-courses'],
    queryFn: async () => {
      const { data } = await api.get('/website/courses');
      return data.data;
    }
  });

  const createMutation = useMutation({
    mutationFn: (newData: any) => api.post('/website/courses', newData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['website-courses'] });
      toast('success', 'Course created successfully');
      setIsModalOpen(false);
      setFormData({});
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string, data: any }) => api.put(`/website/courses/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['website-courses'] });
      toast('success', 'Course updated successfully');
      setIsEditing(null);
      setIsModalOpen(false);
      setFormData({});
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/website/courses/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['website-courses'] });
      toast('success', 'Course deleted successfully');
    }
  });

  const toggleActiveMutation = useMutation({
    mutationFn: (id: string) => api.patch(`/website/courses/${id}/toggle`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['website-courses'] });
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

  const openEdit = (course: any) => {
    setFormData(course);
    setIsEditing(course._id);
    setIsModalOpen(true);
  };

  const openCreate = () => {
    setFormData({});
    setIsEditing(null);
    setIsModalOpen(true);
  };

  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading courses...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Courses</h1>
          <p className="text-slate-600 text-sm">Add and edit courses shown on the Department page.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course: any) => (
          <div key={course._id} className={`bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all ${!course.isActive && 'opacity-60 grayscale'}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center overflow-hidden">
                  {course.image ? (
                    <img src={course.image} alt={course.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-bold text-indigo-700">{course.code}</span>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{course.name}</h3>
                  <p className="text-xs text-slate-500">{course.code}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleActiveMutation.mutate(course._id)} className="text-xs px-2 py-1 bg-slate-100 rounded text-slate-600 hover:bg-slate-200">
                  {course.isActive ? 'Disable' : 'Enable'}
                </button>
                <button onClick={() => openEdit(course)} className="p-1 text-slate-400 hover:text-indigo-600">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => { if(window.confirm('Delete this course?')) deleteMutation.mutate(course._id) }} className="p-1 text-slate-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <p className="text-sm font-medium text-slate-700 mb-2">{course.subjects}</p>
            <p className="text-xs text-slate-500 line-clamp-3">{course.description}</p>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-xl shadow-xl w-full max-w-xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">{isEditing ? 'Edit Course' : 'Add Course'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-5 overflow-y-auto">
              <form id="courseForm" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Course Name</label>
                    <input type="text" required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="e.g. P C M B" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Course Code</label>
                    <input type="text" required value={formData.code || ''} onChange={e => setFormData({...formData, code: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="e.g. PCMB" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Subjects</label>
                  <input type="text" required value={formData.subjects || ''} onChange={e => setFormData({...formData, subjects: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="e.g. Physics | Chemistry | Mathematics | Biology" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea required rows={4} value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="Detailed description..." />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
                  <div className="flex gap-2">
                    <input type="url" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm" placeholder="https://..." />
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
              <button type="submit" form="courseForm" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                <Save className="w-4 h-4" /> Save
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
