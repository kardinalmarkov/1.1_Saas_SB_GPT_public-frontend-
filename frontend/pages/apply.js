import { useState } from 'react';
import Link from 'next/link';
import ProgressBar from '../components/ProgressBar';
import UploadZone from '../components/UploadZone';
import ResultScreen from '../components/ResultScreen';
import { submitClientApplication } from '../utils/api';

const initialForm = {
  fullName: '',
  iin: '',
  email: '',
  phone: ''
};

export default function ApplyPage() {
  const [form, setForm] = useState(initialForm);
  const [creditReport, setCreditReport] = useState(null);
  const [loanDocuments, setLoanDocuments] = useState(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    if (!creditReport || !loanDocuments) {
      setError('Загрузите оба документа (credit_report.pdf и loan_documents.pdf).');
      return;
    }

    try {
      setLoading(true);
      setProgress(15);
      const body = new FormData();
      Object.entries(form).forEach(([key, value]) => body.append(key, value));
      body.append('credit_report', creditReport);
      body.append('loan_documents', loanDocuments);

      setProgress(45);
      const response = await submitClientApplication(body);
      setProgress(100);
      setResult(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Проверка банкротства</h1>
          <Link href="/lawyer" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Кабинет юриста</Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl bg-white p-6 shadow">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-xl border border-slate-300 p-3" placeholder="ФИО" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
            <input className="rounded-xl border border-slate-300 p-3" placeholder="ИИН" value={form.iin} onChange={(e) => setForm({ ...form, iin: e.target.value })} required />
            <input className="rounded-xl border border-slate-300 p-3" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input className="rounded-xl border border-slate-300 p-3" placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <UploadZone id="credit_report" label="credit_report.pdf" file={creditReport} onChange={(e) => setCreditReport(e.target.files?.[0] || null)} />
            <UploadZone id="loan_documents" label="loan_documents.pdf" file={loanDocuments} onChange={(e) => setLoanDocuments(e.target.files?.[0] || null)} />
          </div>

          {(loading || progress > 0) && <ProgressBar progress={progress} label="Обработка заявки" />}
          {error && <p className="text-sm text-rose-600">{error}</p>}

          <button type="submit" disabled={loading} className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {loading ? 'Обработка...' : 'Отправить документы'}
          </button>
        </form>

        <ResultScreen result={result} />
      </div>
    </main>
  );
}
