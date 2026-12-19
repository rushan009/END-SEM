export const RoleToggle = ({ role, setRole }) => (
  <div className="flex border-b border-slate-200 gap-4">
    {["Patient", "Doctor"].map((r) => (
      <button
        key={r}
        type="button"
        onClick={() => setRole(r)}
        aria-pressed={role.toLowerCase() === r.toLowerCase()}
        className={`min-h-10 flex-1 border-b-2 px-2 text-sm font-semibold transition-colors ${
          role.toLowerCase() === r.toLowerCase()
            ? "border-teal-700 text-teal-800"
            : "border-transparent text-slate-500 hover:text-slate-800"
        }`}
      >
        {r}
      </button>
    ))}
  </div>
);