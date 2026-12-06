export const SubmitButton = ({ role, label, type}) => (
  <button
    type={type || "submit"}
    className="w-full min-h-10 rounded border border-[#0f766e] bg-[#0f766e] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#115e59] hover:border-[#115e59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e] disabled:cursor-not-allowed disabled:border-[#e2e8f0] disabled:bg-[#f1f5f9] disabled:text-[#64748b]"
  >
    {label === 'log in'
      ? <span>Log in</span>
      : <span>Create Account as {role}</span>
    }
  </button>
);