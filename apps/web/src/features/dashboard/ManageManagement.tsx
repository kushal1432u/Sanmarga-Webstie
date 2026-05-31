import { Crown } from 'lucide-react';
import AdminCrud from './AdminCrud';

const columns = [
  { key: 'name', label: 'Name', required: true },
  { key: 'designation', label: 'Designation', required: true, placeholder: 'e.g. President, Principal, Secretary' },
  { key: 'message', label: 'Message / Vision Statement', type: 'textarea' as const, required: true },
  { key: 'bio', label: 'Biography', type: 'textarea' as const },
  { key: 'email', label: 'Email' },
  { key: 'linkedIn', label: 'LinkedIn URL' },
  { key: 'photo', label: 'Photo URL', type: 'file-or-text' as const },
  { key: 'order', label: 'Display Order', type: 'number' as const },
];

export default function ManageManagement() {
  return (
    <AdminCrud
      title="Manage Co-Founders & Board"
      subtitle="Add, edit, or remove board members and co-founders."
      apiEndpoint="management"
      columns={columns}
      icon={<Crown className="w-6 h-6 text-yellow-400" />}
    />
  );
}
