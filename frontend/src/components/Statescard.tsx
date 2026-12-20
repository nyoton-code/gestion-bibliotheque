
import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
}: StatsCardProps) {
  return (
    <div className="bg-white border border-[#e9e8e2] rounded-xl p-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-[#85877f]">{title}</p>
        <Icon size={20} className="text-[#68745b]" />
      </div>

      <p className="text-2xl font-semibold mt-4 text-[#252820]">
        {value.toLocaleString("fr-FR")}
      </p>
    </div>
  );
}
