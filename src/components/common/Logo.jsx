import { Sprout } from "lucide-react";
import { Link } from "react-router-dom";

function Logo({ showTagline = true }) {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      
      {/* Logo Icon */}
      <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/20">
        
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10">
          <Sprout
            size={25}
            strokeWidth={2.5}
            className="text-white"
          />
        </div>

      </div>

      {/* Brand Name */}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Career
          <span className="text-emerald-600">
            Sprout
          </span>
        </h1>

        {showTagline && (
          <p className="text-[9px] font-bold tracking-[0.18em] text-indigo-600">
            GROW • LEARN • ACHIEVE
          </p>
        )}
      </div>

    </Link>
  );
}

export default Logo;