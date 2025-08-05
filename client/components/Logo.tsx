interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "h-8",
    md: "h-10",
    lg: "h-12",
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Logo Icon */}
      <div className="relative">
        <svg
          width={size === "sm" ? 32 : size === "md" ? 40 : 48}
          height={size === "sm" ? 32 : size === "md" ? 40 : 48}
          viewBox="0 0 40 40"
          className="relative z-10"
        >
          {/* Background Circle */}
          <circle
            cx="20"
            cy="20"
            r="18"
            fill="url(#logoGradient)"
            stroke="url(#strokeGradient)"
            strokeWidth="2"
          />

          {/* Letter A stylized */}
          <path
            d="M15 28 L20 12 L25 28 M17.5 22 L22.5 22"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Small decorative dots */}
          <circle cx="12" cy="16" r="1.5" fill="rgba(255,255,255,0.6)" />
          <circle cx="28" cy="24" r="1.5" fill="rgba(255,255,255,0.6)" />

          {/* Gradient Definitions */}
          <defs>
            <linearGradient
              id="logoGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient
              id="strokeGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#DB2777" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <span
          className={`font-bold tracking-tight leading-none bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 bg-clip-text text-transparent ${
            size === "sm" ? "text-lg" : size === "md" ? "text-xl" : "text-2xl"
          }`}
        >
          Annyla
        </span>
        <span
          className={`font-medium text-neutral-600 leading-none ${
            size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base"
          }`}
        >
          Store
        </span>
      </div>
    </div>
  );
}
