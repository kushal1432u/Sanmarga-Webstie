import { Trophy } from 'lucide-react';
import AdminCrud from './AdminCrud';

const columns = [
  { key: 'studentName', label: 'Student Name', required: true },
  { key: 'stream', label: 'Stream', type: 'select' as const, required: true, options: [
    { value: 'PCMB', label: 'PCMB' },
    { value: 'PCMC', label: 'PCMC' },
    { value: 'PCME', label: 'PCME' },
    { value: 'Commerce', label: 'Commerce' },
    { value: 'Arts', label: 'Arts' },
  ]},
  { key: 'year', label: 'Year', required: true, placeholder: 'e.g. 2024-25' },
  { key: 'percentage', label: 'Percentage', type: 'number' as const, required: true },
  { key: 'rank', label: 'Rank / Achievement', placeholder: 'e.g. State 3rd' },
  { key: 'marks', label: 'Marks', placeholder: 'e.g. 597/600' },
  { key: 'examType', label: 'Exam Type', type: 'select' as const, required: true, options: [
    { value: 'I PUC', label: 'I PUC' },
    { value: 'II PUC', label: 'II PUC' },
    { value: 'Board', label: 'Board Exam' },
    { value: 'Competitive', label: 'Competitive Exam' },
  ]},
  { key: 'subject', label: 'Subject (if subject topper)' },
  { key: 'achievement', label: 'Achievement Details', type: 'textarea' as const },
  { key: 'photo', label: 'Photo URL' },
  { key: 'isTopper', label: 'Is Topper?', type: 'boolean' as const },
];

export default function ManageResults() {
  return (
    <AdminCrud
      title="Manage Results"
      subtitle="Add, edit, or remove student results and topper records"
      apiEndpoint="results"
      columns={columns}
      icon={<Trophy className="w-6 h-6 text-amber-400" />}
    />
  );
}
