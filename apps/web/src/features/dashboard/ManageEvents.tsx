import { CalendarDays } from 'lucide-react';
import AdminCrud from './AdminCrud';

const columns = [
  { key: 'title', label: 'Event Title', required: true },
  { key: 'description', label: 'Description', type: 'textarea' as const, required: true },
  { key: 'date', label: 'Event Date', type: 'date' as const, required: true },
  { key: 'endDate', label: 'End Date (optional)', type: 'date' as const },
  { key: 'venue', label: 'Venue', required: true },
  { key: 'category', label: 'Category', type: 'select' as const, options: [
    { value: 'cultural', label: 'Cultural' },
    { value: 'sports', label: 'Sports' },
    { value: 'college', label: 'College' },
  ]},
  { key: 'organizer', label: 'Organizer' },
  { key: 'registrationLink', label: 'Registration Link' },
  { key: 'images', label: 'Event Images', type: 'file-or-text' as const, multiple: true },
  { key: 'isPast', label: 'Past Event?', type: 'boolean' as const },
  { key: 'isFeatured', label: 'Featured?', type: 'boolean' as const },
];

export default function ManageEvents() {
  return (
    <AdminCrud
      title="Manage Events"
      subtitle="Add, edit, or remove campus events displayed on the website"
      apiEndpoint="events"
      columns={columns}
      icon={<CalendarDays className="w-6 h-6 text-cyan-400" />}
    />
  );
}
