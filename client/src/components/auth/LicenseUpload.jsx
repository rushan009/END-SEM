export const LicenseUpload = () => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-slate-600">
      Doctor License <span className="text-slate-500 font-normal">(Image)</span>
    </label>
    <div className="relative border border-dashed border-slate-300 rounded p-5 flex flex-col items-center justify-center gap-2 bg-slate-50">
      <div className="w-10 h-10 rounded border border-slate-200 bg-white flex items-center justify-center">
        <svg className="w-5 h-5 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <p className="text-sm text-slate-600">
        <span className="text-teal-800 font-medium">Upload license</span> or drag & drop
      </p>
      <p className="text-sm text-slate-500">PNG, JPG, WEBP up to 10MB</p>
    </div>
  </div>
);