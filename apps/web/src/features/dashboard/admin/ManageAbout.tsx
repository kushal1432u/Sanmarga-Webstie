import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Image as ImageIcon, Loader2 } from 'lucide-react';
import api from '../../../lib/api';

export default function ManageAbout() {
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const { data } = await api.get('/website/about');
        if (data?.data?.imageUrl) {
          setImageUrl(data.data.imageUrl);
        }
      } catch (err) {
        console.error('Failed to fetch about settings', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAbout();
  }, []);

  const handleSave = async () => {
    try {
      setSaving(true);
      await api.put('/website/about', { imageUrl });
      alert('About College section updated successfully!');
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Failed to update');
    } finally {
      setSaving(false);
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
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)' }}>
          <ImageIcon className="w-6 h-6 text-indigo-600" />
          Manage About College Section
        </h1>
        <p className="text-sm text-slate-500 mt-1">Configure the image displayed in the Welcome to Sanmarga PU section.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong p-6 rounded-2xl border border-slate-200"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Image URL</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Paste image URL or select file below..."
              className="w-full bg-slate-100 border border-slate-300 rounded-lg px-4 py-3 text-sm text-slate-800 placeholder:text-slate-500 outline-none focus:border-indigo-500 transition-colors mb-3"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (evt) => {
                    if (evt.target?.result) setImageUrl(evt.target.result as string);
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className="w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 cursor-pointer"
            />
            <p className="text-xs text-slate-500 mt-2">This image will appear on the left side of the Welcome section on the homepage.</p>
          </div>

          {imageUrl && (
            <div className="mt-4 border border-slate-200 rounded-lg p-2 bg-slate-50 max-w-sm">
              <p className="text-xs font-semibold text-slate-500 mb-2">Preview</p>
              <img src={imageUrl} alt="Preview" className="w-full h-48 object-cover rounded" onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL'; }} />
            </div>
          )}

          <div className="pt-4 flex justify-end">
            <button
              onClick={handleSave}
              disabled={saving || !imageUrl}
              className="bg-indigo-600 text-white font-semibold py-2.5 px-6 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2 disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
