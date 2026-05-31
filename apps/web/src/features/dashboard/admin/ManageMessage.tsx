import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Crown, Loader2, Image as ImageIcon } from 'lucide-react';
import api from '../../../lib/api';
import ImageCropperModal from '../../../components/ui/ImageCropperModal';

export default function ManageMessage({ designation }: { designation: string }) {
  const [formData, setFormData] = useState({
    name: '',
    designation: designation,
    message: '',
    photo: ''
  });
  const [recordId, setRecordId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [croppingImage, setCroppingImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchMember = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/website/management');
        const member = data?.data?.find((m: any) => m.designation?.toLowerCase().includes(designation.toLowerCase()));
        if (member) {
          setRecordId(member._id);
          setFormData({
            name: member.name || '',
            designation: member.designation || designation,
            message: member.message || '',
            photo: member.photo || ''
          });
        } else {
          setRecordId(null);
          setFormData({ name: '', designation: designation, message: '', photo: '' });
        }
      } catch (err) {
        console.error(`Failed to fetch ${designation}`, err);
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [designation]);

  const handleSave = async () => {
    try {
      setSaving(true);
      if (recordId) {
        await api.put(`/website/management/${recordId}`, formData);
      } else {
        const { data } = await api.post('/website/management', formData);
        setRecordId(data.data._id);
      }
      alert(`${designation}'s Message updated successfully!`);
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        if (evt.target?.result) {
          setCroppingImage(evt.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)' }}>
          <Crown className="w-6 h-6 text-yellow-500" />
          Manage {designation}'s Message
        </h1>
        <p className="text-sm text-slate-500 mt-1">Update the profile and message for the {designation} page.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm"
      >
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={`e.g. Prof. Rajesh Kulkarni`}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Designation *</label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Message *</label>
            <textarea
              rows={8}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Enter the multi-paragraph message here..."
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <ImageIcon className="w-4 h-4" /> Photo
            </label>
            <div className="flex flex-col md:flex-row gap-4 items-start">
              {formData.photo && (
                <img src={formData.photo} alt="Preview" className="w-32 h-32 object-cover rounded-xl border-4 border-white shadow-md" />
              )}
              <div className="flex-1 w-full space-y-3">
                <input
                  type="text"
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                  placeholder="Paste image URL..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-500 transition-colors"
                />
                <div className="text-center text-xs text-slate-400 font-semibold uppercase">OR</div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleSave}
              disabled={saving || !formData.name || !formData.message}
              className="bg-indigo-600 text-white font-semibold py-2.5 px-8 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2 disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </button>
          </div>
        </div>
      </motion.div>

      {croppingImage && (
        <ImageCropperModal
          imageSrc={croppingImage}
          onCropComplete={(croppedBase64) => {
            setFormData({ ...formData, photo: croppedBase64 });
            setCroppingImage(null);
          }}
          onCancel={() => setCroppingImage(null)}
          aspect={1}
        />
      )}
    </div>
  );
}
