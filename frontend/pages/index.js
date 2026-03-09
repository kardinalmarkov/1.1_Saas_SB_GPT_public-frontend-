import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900 text-white">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-3 rounded-full border border-white/20 px-4 py-1 text-sm">SAMO — Самобанкротство</p>
        <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Самостоятельное банкротство в Казахстане</h1>
        <p className="mb-10 max-w-2xl text-lg text-white/80">
          Автоматизируйте подготовку документов по банкротству: от проверки условий до отправки готового пакета на email.
        </p>
        <Link href="/apply" className="rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-900 shadow-xl hover:bg-indigo-50">
          Начать проверку
        </Link>
      </section>
    </main>
  );
}
