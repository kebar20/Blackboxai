export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {year} Next.js Starter. All rights reserved.</p>
        <p>
          Built with <span className="font-semibold text-slate-700">Next.js 14</span>,{' '}
          <span className="font-semibold text-slate-700">TypeScript</span>, and{' '}
          <span className="font-semibold text-slate-700">Tailwind CSS</span>.
        </p>
      </div>
    </footer>
  );
}
