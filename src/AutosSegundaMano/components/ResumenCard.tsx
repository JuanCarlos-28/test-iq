import { LucideIcon } from 'lucide-react';

export const ResumenCard = ({
  icon: Icon,
  title,
  value,
}: {
  icon: LucideIcon;
  title: string;
  value: number;
}) => (
  <div
    className="
    bg-white border rounded-2xl p-5
    flex items-center gap-4
  "
  >
    <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);
