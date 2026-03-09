import { fileUrl } from '../utils/api';

export default function ResultScreen({ result }) {
  if (!result) return null;

  const { client, analysis, eligibility, documents } = result;

  return (
    <div className="space-y-6 rounded-2xl bg-white p-6 shadow">
      <h3 className="text-xl font-semibold">Результат проверки</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-slate-500">Клиент</p>
          <p className="font-medium">{client.fullName}</p>
          <p className="text-sm text-slate-600">ИИН: {client.iin}</p>
        </div>
        <div>
          <p className="text-slate-500">Статус</p>
          <p className={`font-semibold ${eligibility.eligible ? 'text-emerald-600' : 'text-rose-600'}`}>
            {eligibility.eligible ? 'Подходит под внесудебное банкротство' : 'Не подходит'}
          </p>
          <p className="text-sm text-slate-600">{eligibility.reason}</p>
        </div>
      </div>

      <div>
        <h4 className="mb-2 font-semibold">AI-анализ</h4>
        <pre className="overflow-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-50">{JSON.stringify(analysis, null, 2)}</pre>
      </div>

      <div>
        <h4 className="mb-2 font-semibold">Документы</h4>
        <div className="flex flex-wrap gap-3">
          {documents.map((doc) => (
            <a
              key={doc.path}
              href={fileUrl(doc.path)}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Скачать {doc.type.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
