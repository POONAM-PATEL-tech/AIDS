'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ProblemPage({ params }: { params: Promise<{ id: string }> }) {
  const [darkMode, setDarkMode] = useState(false);
  const [problem, setProblem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('contest-tracker-theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }

    const loadProblem = async () => {
      const { id } = await params;
      const response = await fetch(`/api/problems/${id}`, { cache: 'no-store' });
      const data = await response.json();
      setProblem(data);
      setLoading(false);
    };

    loadProblem();
  }, [params]);

  useEffect(() => {
    localStorage.setItem('contest-tracker-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const pageClasses = darkMode ? 'min-h-screen bg-slate-950 text-slate-100' : 'min-h-screen bg-slate-100 text-slate-800';
  const surfaceClasses = darkMode ? 'bg-slate-900 text-slate-100 border-slate-700' : 'bg-white text-slate-800 border-slate-200';
  const mutedClasses = darkMode ? 'text-slate-300' : 'text-slate-700';
  const softClasses = darkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700';
  const codeClasses = darkMode ? 'bg-slate-950 text-emerald-300' : 'bg-slate-900 text-emerald-300';

  if (loading) {
    return <div className={`${pageClasses} flex items-center justify-center text-lg`}>Loading problem...</div>;
  }

  if (!problem || problem.error) {
    return <div className={`${pageClasses} p-10 text-center text-red-500`}>Problem not found!</div>;
  }

  const solutions = Array.isArray(problem.solutions) && problem.solutions.length > 0
    ? problem.solutions
    : [{ title: 'Optimal Solution', approach: problem.solutionApproach, code: problem.code }];

  return (
    <main className={`${pageClasses} p-6 md:p-10`}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link href="/" className="inline-block text-blue-500 hover:underline">
            ← Back to all contests
          </Link>

          <button
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium ${darkMode ? 'border-slate-700 bg-slate-800 text-slate-100' : 'border-slate-200 bg-white text-slate-700'}`}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span aria-hidden="true">{darkMode ? '☀️' : '🌙'}</span>
            <span>{darkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>

        <div className={`mb-6 flex flex-wrap items-center gap-3 rounded-xl border p-4 ${surfaceClasses}`}>
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
            {problem.subject}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${softClasses}`}>
            {problem.contest}
          </span>
        </div>

        <h1 className={`mb-6 text-3xl font-bold ${darkMode ? 'text-blue-300' : 'text-blue-900'}`}>{problem.title}</h1>

        <section className={`mb-8 rounded-xl border p-6 ${surfaceClasses}`}>
          <h2 className="mb-3 text-xl font-bold">Description</h2>
          <p className={`whitespace-pre-wrap ${mutedClasses}`}>{problem.description}</p>
        </section>

        <section className={`mb-8 rounded-xl border p-6 ${surfaceClasses}`}>
          <h2 className="mb-3 text-xl font-bold">Constraints</h2>
          <ul className={`list-disc space-y-1 pl-6 ${mutedClasses}`}>
            {problem.constraints.map((constraint: string) => (
              <li key={constraint}>{constraint}</li>
            ))}
          </ul>
        </section>

        <section className="mb-8 grid gap-4 md:grid-cols-2">
          <div className={`rounded-xl border p-4 ${surfaceClasses}`}>
            <h3 className="mb-2 text-lg font-bold">Input</h3>
            <pre className={`whitespace-pre-wrap text-sm ${mutedClasses}`}>{problem.sampleInput}</pre>
          </div>

          <div className={`rounded-xl border p-4 ${surfaceClasses}`}>
            <h3 className="mb-2 text-lg font-bold">Output</h3>
            <pre className={`whitespace-pre-wrap text-sm ${mutedClasses}`}>{problem.sampleOutput}</pre>
          </div>
        </section>

        {solutions.map((solution: { title: string; approach: string; code: string }, index: number) => (
          <section key={`${solution.title}-${index}`} className={`mb-8 rounded-xl border p-6 ${surfaceClasses}`}>
            <h2 className={`mb-4 text-xl font-bold ${darkMode ? 'text-blue-300' : 'text-blue-800'}`}>
              💡 {solution.title} ({problem.language})
            </h2>
            <p className={`mb-4 ${mutedClasses}`}><strong>Approach:</strong> {solution.approach}</p>

            <pre className={`overflow-x-auto rounded p-4 ${codeClasses}`}>
              <code>{solution.code}</code>
            </pre>
          </section>
        ))}
      </div>
    </main>
  );
}
