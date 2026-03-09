export default function UploadZone({ id, label, file, onChange, accept = '.pdf' }) {
  return (
    <label className="block cursor-pointer rounded-xl border-2 border-dashed border-slate-300 bg-white p-4 hover:border-indigo-500">
      <input id={id} name={id} type="file" className="hidden" accept={accept} onChange={onChange} required />
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-2 text-sm font-medium text-slate-800">{file ? file.name : 'Нажмите для загрузки PDF'}</div>
    </label>
  );
}
