import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TicketCardProps {
  id: number;
  title: string;
  status: string;
}

export default function TicketCard({ id, title, status }: TicketCardProps) {
  return (
    <Link href={`/user/ticket/${id}`}>
      <div
        className="
          group cursor-pointer
          p-5
          rounded-xl
          bg-white/5
          border border-white/10
          backdrop-blur-md
          transition-all duration-300
          hover:bg-white/10
          hover:border-purple-500/30
          hover:shadow-lg
        "
      >
        {/* Title */}
        <h3
          className="
            text-lg font-semibold
            text-slate-200
            group-hover:text-white
            transition-colors
          "
        >
          {title}
        </h3>

        {/* Status */}
        <p className="mt-2 text-sm text-slate-400 flex items-center gap-2">
          <span className="text-purple-400 font-medium">Status:</span>
          <span className="capitalize">{status}</span>
        </p>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            View details
          </span>

          <ArrowRight
            size={16}
            className="
              text-slate-400
              transition-transform duration-300
              group-hover:translate-x-1
              group-hover:text-purple-400
            "
          />
        </div>
      </div>
    </Link>
  );
}
