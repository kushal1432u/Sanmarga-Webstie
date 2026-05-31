import { MessageSquareQuote } from 'lucide-react';
import AdminCrud from './AdminCrud';

const columns = [
  { key: 'name', label: 'Person Name', required: true },
  { key: 'role', label: 'Role / Designation', required: true, placeholder: 'e.g. PCMB Graduate, 2025' },
  { key: 'type', label: 'Type', type: 'select' as const, required: true, options: [
    { value: 'student', label: 'Student' },
    { value: 'parent', label: 'Parent' },
    { value: 'alumni', label: 'Alumni' },
  ]},
  { key: 'quote', label: 'Testimonial Quote', type: 'textarea' as const, required: true },
  { key: 'rating', label: 'Rating (1-5)', type: 'number' as const },
  { key: 'batch', label: 'Batch / Year' },
  { key: 'company', label: 'Current Company / College' },
  { key: 'photo', label: 'Photo URL' },
  { key: 'order', label: 'Display Order', type: 'number' as const },
];

export default function ManageTestimonials() {
  return (
    <AdminCrud
      title="Manage Testimonials"
      subtitle="Add, edit, or remove student/parent/alumni testimonials"
      apiEndpoint="testimonials"
      columns={columns}
      icon={<MessageSquareQuote className="w-6 h-6 text-emerald-400" />}
    />
  );
}
