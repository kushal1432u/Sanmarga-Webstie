import { Users } from 'lucide-react';
import AdminCrud from './AdminCrud';

const columns = [
  { key: 'name', label: 'Name', required: true },
  { key: 'designation', label: 'Designation', placeholder: 'e.g. Professor, Lecturer' },
  { key: 'staffType', label: 'Staff Type', type: 'select' as const, required: true, options: [
    { value: 'teaching', label: 'Teaching Staff' },
    { value: 'non-teaching', label: 'Non-Teaching Staff' },
    { value: 'supporting', label: 'Supporting Department' },
  ]},
  { key: 'department', label: 'Department', placeholder: 'e.g. Physics, Administration' },
  { key: 'qualification', label: 'Qualification' },
  { key: 'experience', label: 'Experience (e.g. 10 Years)' },
  { key: 'email', label: 'Email Address' },
  { key: 'phone', label: 'Phone Number' },
  { key: 'image', label: 'Profile Photo', type: 'file-or-text' as const, required: true },
  { key: 'order', label: 'Display Order', type: 'number' as const },
];

export default function ManageFaculty() {
  return (
    <AdminCrud
      title="Manage Faculty & Staff"
      subtitle="Add, edit, or remove staff members and group them by type and department."
      apiEndpoint="faculty"
      columns={columns}
      icon={<Users className="w-6 h-6 text-blue-500" />}
    />
  );
}
