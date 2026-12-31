interface CircularProgressProps {
  percentage: number;
}

const CircularProgress = ({ percentage }: CircularProgressProps) => {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(percentage, 0), 100);
  const offset = circumference * (1 - progress / 100);

  return (
    <div className="relative size-18 shrink-0">
      <svg viewBox="0 0 72 72" className="size-full -rotate-90">
        <circle cx="36" cy="36" r={radius} strokeWidth={8} className="fill-none stroke-slate-200" />
        <circle
          cx="36"
          cy="36"
          r={radius}
          strokeWidth={8}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="fill-none stroke-primary transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[0.9375rem] leading-none font-extrabold">
        {Math.round(progress)}%
      </span>
    </div>
  );
};

export default CircularProgress;
