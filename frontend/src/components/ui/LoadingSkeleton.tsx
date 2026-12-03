export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse bg-slate-200 rounded-lg ${className}`} />;
}

export function CardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 animate-pulse">
      <div className="bg-slate-200 rounded h-5 w-2/3 mb-4" />
      <div className="bg-slate-200 rounded h-3 w-full mb-2" />
      <div className="bg-slate-200 rounded h-3 w-4/5 mb-2" />
      <div className="bg-slate-200 rounded h-3 w-3/4" />
    </div>
  );
}
