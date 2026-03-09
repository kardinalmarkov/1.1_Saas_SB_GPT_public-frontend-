import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fileUrl, getClients } from '../utils/api';

export default function LawyerPage() {
  const [clients, setClients] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getClients().then(setClients).catch((err) => setError(err.message));
  }, []);

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Кабинет юриста</h1>
          <Link href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">На главную</Link>
        </div>
        {error && <p className="text-rose-600">{error}</p>}
        <div className="overflow-hidden rounded-2xl bg-white shadow">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="px-4 py-3">ФИО</th>
                <th className="px-4 py-3">ИИН</th>
                <th className="px-4 py-3">Статус</th>
                <th className="px-4 py-3">Документы</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-t">
                  <td className="px-4 py-3">{client.fullName}</td>
                  <td className="px-4 py-3">{client.iin}</td>
                  <td className="px-4 py-3">{client.status}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      {(client.documents || []).map((doc) => (
                        <a key={doc.path} href={fileUrl(doc.path)} className="rounded bg-indigo-600 px-3 py-1 text-xs font-medium text-white" target="_blank" rel="noreferrer">
                          {doc.type.toUpperCase()}
                        </a>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
