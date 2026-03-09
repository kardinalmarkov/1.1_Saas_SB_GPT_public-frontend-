export default function ProgressBar({ progress, label }) {
  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between text-sm text-slate-600">
        <span>{label}</span>
        <span>{progress}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
