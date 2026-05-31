import { MonitorPlay } from 'lucide-react';
import AdminCrud from './AdminCrud';

const columns = [
  { key: 'title', label: 'Main Headline', required: true },
  { key: 'subtitle', label: 'Subtitle / Description' },
  { key: 'mediaType', label: 'Media Type', type: 'select' as const, required: true, options: [
    { value: 'image', label: 'Image (Photo)' },
    { value: 'video', label: 'Video' },
  ]},
  { key: 'mediaUrl', label: 'Media URL (Image or Video Link)', type: 'file-or-text' as const, multiple: true, required: true },
  { key: 'ctaText', label: 'Button Text (Optional)', placeholder: 'e.g. Apply Now' },
  { key: 'ctaLink', label: 'Button Link (Optional)', placeholder: 'e.g. /admissions' },
  { key: 'order', label: 'Display Order', type: 'number' as const },
];

export default function ManageHero() {
  return (
    <AdminCrud
      title="Manage Hero Slides"
      subtitle="Add, edit, or reorder the photos and videos displayed on the homepage slider"
      apiEndpoint="hero-slides"
      columns={columns}
      icon={<MonitorPlay className="w-6 h-6 text-pink-400" />}
    />
  );
}
