import { ArrowRight } from "lucide-react";
import { Link } from 'react-router-dom'

export default function ShiningButton() {
  const label = "Get started";
  return (
    <Link to="/quiz">
        <button
        type="button"
        className="group/shine relative flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#155EFF] px-6 text-sm font-semibold text-white outline-4 outline-offset-4 outline-[#155EFF]/0 outline-solid transition-colors duration-500 hover:outline-[#155EFF]/100"
        >
        {label}
        <ArrowRight className="size-4 transition-transform duration-700 ease-in-out group-hover/shine:translate-x-2 group-hover/shine:scale-125" />
        <div className="absolute -left-16 top-0 h-full w-12 rotate-[30deg] scale-y-150 bg-white/10 transition-[left] duration-700 ease-in-out group-hover/shine:left-[calc(100%+1rem)]" />
        </button>
    </Link>
  );
}
